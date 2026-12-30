import { PdfProcessor } from "@/app/shared/types/processor-adapter";
import { CompressPdfInput, ProcessedResult, MergePdfInput, SplitPdfInput, PdfToImagesInput } from "@/app/shared/types/processors";

export class WasmPdfProcessor implements PdfProcessor {
    compress(input: CompressPdfInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }
    mergePdf(input: MergePdfInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }
    splitPdf(input: SplitPdfInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }
    toImages(input: PdfToImagesInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }

}