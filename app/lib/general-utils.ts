import { DEFAULT_COMPRESSION_QUALITY_HIGH, DEFAULT_CONVERT_FORMAT, DEFAULT_IMG_TO_PDF_FILENAME, DEFAULT_MERGE_PDF_FILENAME, TOOLS_NAME } from "../shared/_constants/tools";
import { ToolItem } from "../shared/types/link";
import { AbstractInput, CompressImageInput, ConvertImageInput, ImagesToPdfInput, MergePdfInput } from "../shared/types/processors";
import { StagedFile } from "../shared/types/selected-file";

export const getInitialToolConfig = (tool: ToolItem, selectedFilesToEdit: StagedFile[], currentConfig: AbstractInput | null): AbstractInput => {
    switch (tool.name) {
        case TOOLS_NAME.COMPRESS_IMAGE:
            return {
                files: selectedFilesToEdit,
                quality: (currentConfig as CompressImageInput)?.quality || DEFAULT_COMPRESSION_QUALITY_HIGH
            } as AbstractInput;
        case TOOLS_NAME.COMPRESS_PDF:
        case TOOLS_NAME.PDF_TO_IMAGES:
            return {files: selectedFilesToEdit};
        case TOOLS_NAME.CONVERT_IMAGE:
            return {
                files: selectedFilesToEdit,
                targetFormat: (currentConfig as ConvertImageInput)?.targetFormat || DEFAULT_CONVERT_FORMAT,
                quality: (currentConfig as ConvertImageInput)?.quality || DEFAULT_COMPRESSION_QUALITY_HIGH
            } as AbstractInput;
        case TOOLS_NAME.IMAGE_TO_PDF:
            return {
                files: selectedFilesToEdit,
                outputFileName: (currentConfig as ImagesToPdfInput)?.outputFileName || DEFAULT_IMG_TO_PDF_FILENAME
            } as AbstractInput;
        case TOOLS_NAME.MERGE_PDF:
            return {
                files: selectedFilesToEdit,
                outputFileName: (currentConfig as MergePdfInput)?.outputFileName || DEFAULT_MERGE_PDF_FILENAME
            } as AbstractInput
        case TOOLS_NAME.SPLIT_PDF:
            return {
                files: selectedFilesToEdit,
            } as AbstractInput
    }
}