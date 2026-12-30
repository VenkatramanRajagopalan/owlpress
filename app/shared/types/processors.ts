import { StagedFile } from "./selected-file";

export type OutputImageFormat = 'image/jpeg' | 'image/png' | 'image/webp' | 'image/svg+xml';

export interface AbstractInput {
    files: StagedFile[]
}

export interface CompressImageInput extends AbstractInput {
    quality: number; // 0.1 to 1.0
    targetFormat?: OutputImageFormat;
}

export interface ConvertImageInput extends AbstractInput {
    targetFormat: OutputImageFormat;
    quality?: number; // 0.1 to 1.0
}

export interface ImagesToPdfInput extends AbstractInput {
    outputFileName: string;
}

export interface PdfToImagesInput extends AbstractInput {
    targetFormat: 'images/png' | 'image/jpeg';
    scale?: number;
}

export interface MergePdfInput extends AbstractInput {
    outputFileName: string;
}

export interface SplitPdfInput extends AbstractInput {
    pageIndices: string[];
    outputFileNames?: string[];
}

export interface CompressPdfInput extends AbstractInput {
    quality?: number; //0.1 to 1.0
}

export interface FileMeta {
    size: string;
    sizeRaw: number;
    fileName: string;
}

export interface ProcessedResult {
    blob: Blob;
    fileMeta: FileMeta
}