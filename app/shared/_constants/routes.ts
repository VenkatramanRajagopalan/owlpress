export const ROUTES = {
    PDFS: '/pdfs',
    IMAGES: '/images',
    compressImages: '/images/compress-images',
    convertFormat: '/images/convert-format',
    imagesToPDF: '/images/images-to-pdf',
    compressPdf: '/pdfs/compress-pdf',
    pdfToImages: '/pdfs/pdf-to-images',
    mergePdfs: '/pdfs/merge-pdfs',
    splitPdf: '/pdfs/split-pdf',
}
const github_username = 'venkatramanrajagopalan';
export const BASE_URL = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const SITE_URL = `https://${github_username}.github.io${BASE_URL}`;


export const ROUTE_CHILDS = {
    [ROUTES.PDFS]: [ROUTES.compressPdf, ROUTES.pdfToImages, ROUTES.mergePdfs, ROUTES.splitPdf],
    [ROUTES.IMAGES]: [ROUTES.compressImages, ROUTES.convertFormat, ROUTES.imagesToPDF]
}
