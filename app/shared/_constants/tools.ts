export enum TOOLS_NAME {
    COMPRESS_IMAGE = 'compressImage',
    CONVERT_IMAGE = 'convertImage',
    IMAGE_TO_PDF = 'imageToPdf',
    COMPRESS_PDF = 'compressPdf',
    SPLIT_PDF = 'splitPdf',
    MERGE_PDF = 'mergePdf',
    PDF_TO_IMAGES = 'pdfToImages'
}

export const DEFAULT_COMPRESSION_QUALITY_HIGH = 1.0;
export const DEFAULT_CONVERT_FORMAT = 'image/jpeg';
export const DEFAULT_COMPRESSION_QUALITY_LOW = 0.75;
export const DEFAULT_IMG_TO_PDF_FILENAME = 'owlpress-img-to-pdf'
export const DEFAULT_FILENAME = 'owlpress-processed-file'
export const DEFAULT_MERGE_PDF_FILENAME = 'owlpress-merged-pdf'
export const DEFAULT_SPLIT_PDF_FILENAME = 'owlpress-split-pdf'
export const DEFAULT_SPLIT_PDF_FILENAME_PREFIX = 'owlpress-'

export const APPLICABLE_FILE_TYPES = ['image/svg+xml', 'application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];