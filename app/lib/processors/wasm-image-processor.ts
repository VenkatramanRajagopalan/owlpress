import { ImageProcessor } from "@/app/shared/types/processor-adapter";
import { CompressImageInput, ProcessedResult, ConvertImageInput, ImagesToPdfInput } from "@/app/shared/types/processors";

export class WasmImageProcessor implements ImageProcessor {
    compress(input: CompressImageInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }
    convert(input: ConvertImageInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }
    toPdf(input: ImagesToPdfInput): Promise<ProcessedResult> {
        throw new Error("Method not implemented.");
    }

}