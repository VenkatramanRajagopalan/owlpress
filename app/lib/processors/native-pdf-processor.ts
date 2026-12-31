import { DEFAULT_FILENAME, DEFAULT_SPLIT_PDF_FILENAME } from "@/app/shared/_constants/tools";
import { PdfProcessor } from "@/app/shared/types/processor-adapter";
import { CompressPdfInput, MergePdfInput, PdfToImagesInput, ProcessedResult, SplitPdfInput } from "@/app/shared/types/processors";
import { PDFDocument } from 'pdf-lib';


export default class NativePdfProcessor implements PdfProcessor {
    compress(input: CompressPdfInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }
    async mergePdf(input: MergePdfInput): Promise<ProcessedResult> {
        const mergedPdf = await PDFDocument.create();

        await Promise.all(input.files.map(async file => {
            const buffer = await file.file.arrayBuffer();
            const pdf = await PDFDocument.load(buffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }));

        const pdfBytes = await mergedPdf.save({useObjectStreams: true});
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
    async splitPdf(input: SplitPdfInput): Promise<ProcessedResult> {
        const inputFile = input.files[0]
        const pdfArrayBuffer = await inputFile.file.arrayBuffer();
        const sourcePdf = await PDFDocument.load(pdfArrayBuffer);
        const newPdf = await PDFDocument.create();

        const copiedPages = await newPdf.copyPages(sourcePdf, this.getPageIndices(input.pageIndices[0]));
        copiedPages.forEach((page) => newPdf.addPage(page));
        const pdfBytes = await newPdf.save({useObjectStreams: true});
        const safeArrayBuffer = pdfBytes.buffer.slice(
            pdfBytes.byteOffset,
            pdfBytes.byteOffset + pdfBytes.byteLength
        ) as ArrayBuffer;
        const blob = new Blob([safeArrayBuffer], { type: 'application/pdf' });
        return {
            blob: blob,
            fileMeta: {fileName: `${input.outputFileNames?.[0] || DEFAULT_SPLIT_PDF_FILENAME+'-'+inputFile.name}.pdf`, size: `${blob.size/(1024*1024)}mb`, sizeRaw: blob.size},
        }
    }
    toImages(input: PdfToImagesInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }

    getPageIndices(indiceTuples: string): number[] {
        const comaSeparatedValues: string[] = indiceTuples.split(',');
        const numberIndices: number[] = [];
        comaSeparatedValues.forEach(value => {
            const pages = value.split('-');
            const start = Number(pages[0].trim());
            const end = Number(pages[1]?.trim() ?? pages[0].trim());

            if (Number.isInteger(start) && Number.isInteger(end) && start > 0 && end >= start) {
                for (let page = start; page <= end; page++) {
                    numberIndices.push(page - 1);
                }
            }
        });
        return numberIndices;
    }
    
}