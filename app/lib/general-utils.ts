import { DEFAULT_COMPRESSION_QUALITY_HIGH, DEFAULT_CONVERT_FORMAT, DEFAULT_IMG_TO_PDF_FILENAME, DEFAULT_MERGE_PDF_FILENAME, TOOLS_NAME } from "../shared/_constants/tools";
import { ToolItem } from "../shared/types/link";
import { AbstractInput, CompressImageInput, ConvertImageInput, ImagesToPdfInput, MergePdfInput, SplitPdfInput } from "../shared/types/processors";
import { StagedFile } from "../shared/types/selected-file";

export const getInitialToolConfig = (tool: ToolItem, selectedFilesToEdit: StagedFile[], currentConfig: AbstractInput | null): {abstractInput: AbstractInput | null, errorMsg: string} => {
    let abstractInput: AbstractInput | null = currentConfig;
    let errorMessage: string = '';
    switch (tool.name) {
        case TOOLS_NAME.COMPRESS_IMAGE:
            abstractInput = {
                files: selectedFilesToEdit,
                quality: (currentConfig as CompressImageInput)?.quality || DEFAULT_COMPRESSION_QUALITY_HIGH
            } as AbstractInput;
            break;
        case TOOLS_NAME.COMPRESS_PDF:
        case TOOLS_NAME.PDF_TO_IMAGES:
            abstractInput = currentConfig;
            break;
        case TOOLS_NAME.CONVERT_IMAGE:
            abstractInput = {
                files: selectedFilesToEdit,
                targetFormat: (currentConfig as ConvertImageInput)?.targetFormat || DEFAULT_CONVERT_FORMAT,
                quality: (currentConfig as ConvertImageInput)?.quality || DEFAULT_COMPRESSION_QUALITY_HIGH
            } as AbstractInput;
            break;
        case TOOLS_NAME.IMAGE_TO_PDF:
            abstractInput = {
                files: selectedFilesToEdit,
                outputFileName: (currentConfig as ImagesToPdfInput)?.outputFileName || DEFAULT_IMG_TO_PDF_FILENAME
            } as AbstractInput;
            break;
        case TOOLS_NAME.MERGE_PDF:
            abstractInput = {
                files: selectedFilesToEdit,
                outputFileName: (currentConfig as MergePdfInput)?.outputFileName || DEFAULT_MERGE_PDF_FILENAME
            } as AbstractInput;
            break;
        case TOOLS_NAME.SPLIT_PDF:
            const existingValues = (currentConfig as SplitPdfInput);
            if (existingValues) {
                const pageIndexNotAvailable = existingValues.pageIndices?.filter(index => index == '' || index == undefined);
                if (pageIndexNotAvailable && pageIndexNotAvailable.length <= 0) {
                    errorMessage = 'Please provide page indices to split the pdf.'
                    abstractInput = {
                        files: selectedFilesToEdit,
                    };
                } else {
                    abstractInput = {
                        files: selectedFilesToEdit,
                        pageIndices: existingValues.pageIndices
                    } as AbstractInput;
                }
            } else {
                errorMessage = 'Please provide page indices to split the pdf.'
            }
            break;
    }
    return {abstractInput: abstractInput, errorMsg: errorMessage};
}