import JSZip from "jszip";
import { TOOLS_NAME } from "../shared/_constants/tools";
import { ToolItem } from "../shared/types/link";
import { AbstractInput, CompressImageInput, CompressPdfInput, ConvertImageInput, ImagesToPdfInput, MergePdfInput, PdfToImagesInput, ProcessedResult, SplitPdfInput } from "../shared/types/processors";
import { imgProcessor, pdfProcessor } from "./processors";

const DEFAULT_COMPRESSION_FILE_NAME = 'compressed-images.zip';

export async function abstractProcessor(tool: ToolItem, input: AbstractInput) {
    if (input.files == null || input.files == undefined) {
        input.files = []
    }
    
    switch (tool.name) {
        case TOOLS_NAME.COMPRESS_IMAGE:
            return await imgProcessor.compress(input as CompressImageInput);
        case TOOLS_NAME.COMPRESS_PDF:
            return await pdfProcessor.compress(input as CompressPdfInput);
        case TOOLS_NAME.CONVERT_IMAGE:
            return await imgProcessor.convert(input as ConvertImageInput);
        case TOOLS_NAME.IMAGE_TO_PDF:
            return await imgProcessor.toPdf(input as ImagesToPdfInput);
        case TOOLS_NAME.MERGE_PDF:
            return await pdfProcessor.mergePdf(input as MergePdfInput);
        case TOOLS_NAME.PDF_TO_IMAGES:
            return await pdfProcessor.toImages(input as PdfToImagesInput);
        case TOOLS_NAME.SPLIT_PDF:
            return await pdfProcessor.splitPdf(input as SplitPdfInput);
    }
}

export function downloadFile(output: ProcessedResult) {
    const url = URL.createObjectURL(output.blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${output.fileMeta.fileName}`; // e.g., 'image.webp', 'images.zip'
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Revoke after a short delay so the browser has time to start the download
    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
}

export async function createZipBlob(output: ProcessedResult[]): Promise<ProcessedResult> {
    const zip = new JSZip();
    for (const entry of output) {
        zip.file(entry.fileMeta.fileName, entry.blob);
    }

    const zipFile = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
    });

    return {
        blob: zipFile,
        fileMeta: {
            fileName: `${DEFAULT_COMPRESSION_FILE_NAME}`,
            size: `${(zipFile.size) / (1024*1024)}mb`,
            sizeRaw: zipFile.size
        }
    };

}