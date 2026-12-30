import { ImageProcessor, PdfProcessor } from "@/app/shared/types/processor-adapter";
import { NativeImageProcessor } from "./native-image-processor";
import { WasmImageProcessor } from "./wasm-image-processor";
import NativePdfProcessor from "./native-pdf-processor";
import { WasmPdfProcessor } from "./wasm-pdf-processor";
import { createZipBlob } from "../abstract-processor";
import { DEFAULT_SPLIT_PDF_FILENAME } from "@/app/shared/_constants/tools";

const nativeImageProcessor: ImageProcessor = new NativeImageProcessor();
const wasmImageProcessor: ImageProcessor = new WasmImageProcessor();

const nativePdfProcessor: PdfProcessor = new NativePdfProcessor();
const wasmPdfProcessor: PdfProcessor = new WasmPdfProcessor();

export const imgProcessor: ImageProcessor = {
    convert: async (input) => {
        if (input.files.length == 1) {
            return nativeImageProcessor.convert(input);
        } else {
            const processedFiles = await Promise.all(input.files.map(file => nativeImageProcessor.convert({files: [file], targetFormat: input.targetFormat, quality: input.quality})));
            return createZipBlob(processedFiles);
        }
    },
    compress: async (input) => {
        if (input.files.length == 1) {
            return nativeImageProcessor.compress(input)
        } else {
            const processedFiles = await Promise.all(input.files.map(file => nativeImageProcessor.compress({files: [file], targetFormat: input.targetFormat, quality: input.quality})));
            return createZipBlob(processedFiles);
        }
    },
    toPdf: (input) => nativeImageProcessor.toPdf(input)
}

export const pdfProcessor: PdfProcessor = {
    compress: (input) => wasmPdfProcessor.compress(input),
    splitPdf: async (input) => {
        const processedFiles = await Promise.all(input.files.map((file, index) => nativePdfProcessor.splitPdf({files: [file], outputFileNames: [input.outputFileNames?.[index] || DEFAULT_SPLIT_PDF_FILENAME], pageIndices: [input.pageIndices[index]]})))
        return createZipBlob(processedFiles);
    },
    mergePdf: (input) => nativePdfProcessor.mergePdf(input),
    toImages: (input) => nativePdfProcessor.toImages(input)
}