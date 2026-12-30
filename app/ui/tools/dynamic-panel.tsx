import { TOOLS_NAME } from "@/app/shared/_constants/tools";
import { ToolItem } from "@/app/shared/types/link";
import CompressImageConfig from "./image-tools/compress-image";
import ConvertImageConfig from "./image-tools/convert-image";
import ImagesToPdfConfig from "./image-tools/images-to-pdf";
import CompressPdfConfig from "./pdf-tools/compress-pdf";
import MergePdfConfig from "./pdf-tools/merge-pdf";
import PdfToImageConfig from "./pdf-tools/pdf-to-images";
import SplitPdfConfig from "./pdf-tools/split-pdf";
import { StagedFile } from "@/app/shared/types/selected-file";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DynamicPanel({selectedFiles, tool, onToolConfigChange}: Readonly<{selectedFiles: StagedFile[], tool: ToolItem, onToolConfigChange: (changedEvent: any) => void}>) {
    switch(tool.name) {
        case TOOLS_NAME.COMPRESS_IMAGE:
            return <CompressImageConfig selectedFiles={selectedFiles} onChange={(e) => onToolConfigChange(e)}></CompressImageConfig>
        case TOOLS_NAME.CONVERT_IMAGE:
            return <ConvertImageConfig selectedFiles={selectedFiles} onChange={(e) => onToolConfigChange(e)}></ConvertImageConfig>
        case TOOLS_NAME.IMAGE_TO_PDF:
            return <ImagesToPdfConfig selectedFiles={selectedFiles} onChange={(e) => onToolConfigChange(e)}></ImagesToPdfConfig>
        case TOOLS_NAME.COMPRESS_PDF:
            return <CompressPdfConfig onChange={(e) => onToolConfigChange(e)}></CompressPdfConfig>
        case TOOLS_NAME.MERGE_PDF:
            return <MergePdfConfig selectedFiles={selectedFiles} onChange={(e) => onToolConfigChange(e)}></MergePdfConfig>
        case TOOLS_NAME.PDF_TO_IMAGES:
            return <PdfToImageConfig onChange={(e) => onToolConfigChange(e)}></PdfToImageConfig>
        case TOOLS_NAME.SPLIT_PDF:
            return <SplitPdfConfig selectedFiles={selectedFiles} onChange={(e) => onToolConfigChange(e)}></SplitPdfConfig>
    }
}