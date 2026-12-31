import { DEFAULT_FILENAME } from "@/app/shared/_constants/tools";
import { ImageProcessor } from "@/app/shared/types/processor-adapter";
import { CompressImageInput, ConvertImageInput, ImagesToPdfInput, OutputImageFormat, ProcessedResult } from "@/app/shared/types/processors";

// Standard A4 in PDF points (1 pt = 1/72 inch)
const A4_PORTRAIT: [number, number] = [595.28, 841.89];
const DEFAULT_MARGIN = 24;

export class NativeImageProcessor implements ImageProcessor {

    extensionForMime(mime: OutputImageFormat): string {
        switch (mime) {
            case 'image/jpeg':
                return 'jpg';
            case 'image/webp':
                return 'webp';
            case 'image/png':
                return 'png';
            case 'image/svg+xml':
                return 'svg';
        }
    }

    resolveOutputMime(file: File): OutputImageFormat {
        if (file.type === 'image/jpeg' || file.type === 'image/webp' || file.type === 'image/png' || file.type === 'image/svg+xml') {
            return file.type;
        }
        // Fallback for formats like AVIF/HEIC/SVG when using Canvas compression
        return 'image/webp';
    }

    buildOutputFileName(originalName: string, mime: OutputImageFormat): string {
        const baseName = originalName.replace(/\.[^/.]+$/, '');
        return `${baseName || DEFAULT_FILENAME}-compressed.${this.extensionForMime(mime)}`;
    }

    async generateBlob(imgObj: ImageBitmap | HTMLImageElement, targetMime: string, quality: number | undefined): Promise<Blob> {
        const canvas = document.createElement('canvas');
        canvas.width = imgObj.width;
        canvas.height = imgObj.height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
            throw new Error('Could not initialize 2D canvas context');
        }

        // If converting a transparent image (like PNG) to JPEG, fill background first
        // so transparent pixels do not turn solid black.
        if (targetMime === 'image/jpeg') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.drawImage(imgObj, 0, 0, canvas.width, canvas.height);

        return await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
                (result) => {
                    if (result) {
                        resolve(result);
                    } else {
                        reject(new Error('Canvas toBlob returned null'));
                    }
                },
                targetMime,
                targetMime === 'image/png' ? undefined : quality
            );
        });
    }

    async compress(input: CompressImageInput): Promise<ProcessedResult> {
        const stagedFile = input.files[0];
        const targetMime = this.resolveOutputMime(stagedFile.file);
        const clampedQuality = Math.min(1, Math.max(0.05, input.quality));

        const bitmap = await createImageBitmap(stagedFile.file);

        try {
            const blob = await this.generateBlob(bitmap, targetMime, clampedQuality);

            // Guard against cases where re-encoding produces a larger file than the original
            if (blob.size >= stagedFile.file.size && targetMime === stagedFile.file.type) {
                return {
                    blob: stagedFile.file,
                    fileMeta: {
                        fileName: this.buildOutputFileName(stagedFile.file.name, targetMime),
                        size: `${stagedFile.file.size/(1024*1024)}mb`,
                        sizeRaw: stagedFile.file.size
                    } 
                };
            }

            return {
                blob,
                fileMeta: {
                    fileName: this.buildOutputFileName(stagedFile.file.name, targetMime),
                    size: `${stagedFile.file.size/(1024*1024)}mb`,
                    sizeRaw: stagedFile.file.size
                }
            };
        } finally {
            bitmap.close();
        }
    }
    async convert(input: ConvertImageInput): Promise<ProcessedResult> {
        const img = new Image();
        img.crossOrigin = 'anonymous'; // Required if loading from another origin with CORS enabled
        await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = () => reject(new Error('Failed to load image'));
            img.src = input.files[0].previewUrl;
        });
        
        const blob = await this.generateBlob(img, input.targetFormat, input.quality || 1);
        return {
            blob,
            fileMeta: {
                fileName: `${input.files[0].name.split('.')[0] || DEFAULT_FILENAME}.${input.targetFormat.split('/')[1]}`,
                size: `${(blob.size) / (1024*1024)} mb`,
                sizeRaw: blob.size
            }
        }
    }

    async toPdf(input: ImagesToPdfInput): Promise<ProcessedResult> {
        if (input.files.length === 0) {
            throw new Error('At least one image is required to create a PDF');
        }

        const { PDFDocument } = await import('pdf-lib');
        const pdfDoc = await PDFDocument.create();
        let maxWidth = 0;
        let maxHeight = 0;
        const embeddedImages = await Promise.all(input.files.map(async (file) => {
            let embImg = null;
            if (file.file.type === 'image/jpeg') {
                const bytes = await file.file.arrayBuffer();
                embImg = await pdfDoc.embedJpg(bytes);
            } else if (file.file.type === 'image/png') {
                const bytes = await file.file.arrayBuffer();
                embImg = await pdfDoc.embedPng(bytes);
            } else {
                // Convert formats like WEBP/AVIF/SVG to PNG before embedding in pdf-lib
                const bitmap = await createImageBitmap(file.file);
                try {
                    const blob = await this.generateBlob(bitmap, 'image/png', 1);
                    const pngBytes = await blob.arrayBuffer();
                    embImg = await pdfDoc.embedPng(pngBytes);
                } finally {
                    bitmap.close();
                }
            }
            maxWidth = Math.max(maxWidth, embImg.width);
            maxHeight = Math.max(maxHeight, embImg.height);
            return embImg;
        }));

        for (const embeddedImage of embeddedImages) {
            const [pageWidth, pageHeight] = [maxWidth > DEFAULT_MARGIN ? maxWidth : maxWidth + 24, maxHeight > DEFAULT_MARGIN ? maxHeight : maxHeight + 24];
            const margin = DEFAULT_MARGIN;
            const usableWidth = pageWidth - margin * 2;
            const usableHeight = pageHeight - margin * 2;

            // Fit image inside usable area while keeping original aspect ratio
            const scale = Math.min(
                usableWidth / embeddedImage.width,
                usableHeight / embeddedImage.height
            );
            const drawWidth = embeddedImage.width * scale;
            const drawHeight = embeddedImage.height * scale;

            // Center on page (PDF origin (0, 0) is bottom-left)
            const x = (pageWidth - drawWidth) / 2;
            const y = (pageHeight - drawHeight) / 2;

            const page = pdfDoc.addPage([pageWidth, pageHeight]);
            page.drawImage(embeddedImage, {
                x, y, width: drawWidth, height: drawHeight,
            });
        }

        const pdfBytes = await pdfDoc.save();
        const safeArrayBuffer = pdfBytes.buffer.slice(
            pdfBytes.byteOffset,
            pdfBytes.byteOffset + pdfBytes.byteLength
        ) as ArrayBuffer;
        const blob = new Blob([safeArrayBuffer], { type: 'application/pdf' });
        return {
            blob: blob,
            fileMeta: {fileName: `${input.outputFileName || DEFAULT_FILENAME}.pdf`, size: `${blob.size/(1024*1024)}mb`, sizeRaw: blob.size},
        }
    }
}