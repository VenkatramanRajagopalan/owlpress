import { CompressImageInput, CompressPdfInput, ConvertImageInput, ImagesToPdfInput, MergePdfInput, PdfToImagesInput, ProcessedResult, SplitPdfInput } from "./processors";

export interface ImageProcessor {
    compress(input: CompressImageInput): Promise<ProcessedResult>;
    convert(input: ConvertImageInput): Promise<ProcessedResult>;
    toPdf(input: ImagesToPdfInput): Promise<ProcessedResult>;
}

export interface PdfProcessor {
    compress(input: CompressPdfInput): Promise<ProcessedResult>;
    mergePdf(input: MergePdfInput): Promise<ProcessedResult>;
    splitPdf(input: SplitPdfInput): Promise<ProcessedResult>;
    toImages(input: PdfToImagesInput): Promise<ProcessedResult>;
}