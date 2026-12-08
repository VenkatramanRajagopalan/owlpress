import { ArrowsPointingInIcon, ArrowsRightLeftIcon, Square3Stack3DIcon, DocumentMinusIcon, DocumentPlusIcon } from "@heroicons/react/24/solid"
import CustomLink from "../interface/link";
import SubMenuLinkButton from "./sub-menu-link-button";
import { ROUTES } from "@/app/_constants/routes";

const imagesMenus: CustomLink[] = [
    { name: 'compressImages', href: ROUTES.compressImages, icon: ArrowsPointingInIcon, label: "Compress Images", description: "Reduce size instantly" },
    { name: 'convertFormat', href: ROUTES.convertFormat, icon: ArrowsRightLeftIcon, label: "Convert Format", description: "PNG, JPEG, WEBP" },
    { name: 'imagesToPDF', href: ROUTES.imagesToPDF, icon: Square3Stack3DIcon, label: "Images to PDF", description: "Merge images into a single PDF" }
]

const pdfMenus: CustomLink[] = [
    { name: 'compressPdf', href: ROUTES.compressPdf, icon: ArrowsPointingInIcon, label: "Compress PDF", description: "Compress without losing quality" },
    { name: 'pdfToImages', href: ROUTES.pdfToImages, icon: ArrowsRightLeftIcon, label: "PDF to Images", description: "Extract Pages as JPG or PNG" },
    { name: 'mergePdfs', href: ROUTES.mergePdfs, icon: DocumentPlusIcon, label: "Merge PDFs", description: "Combine multiple PDFs into one" },
    { name: 'splitPdf', href: ROUTES.splitPdf, icon: DocumentMinusIcon, label: "Split PDF", description: "Extract pages into separate files" }
]

const menuMapping: { [key: string]: { title: string; menus: CustomLink[] } } = {
    images: { title: 'Image Tools', menus: imagesMenus },
    pdf: { title: 'PDF Tools', menus: pdfMenus }
}

export default function PopoverSubmenu({parentMenu, onClickOutside}: Readonly<{parentMenu: string; onClickOutside: () => void}>) {

    return (
        <>
            <div className="fixed inset-0 z-9 bg-black/50 backdrop-blur-xs" onClick={onClickOutside}></div>
            <div className="transition-all fixed bottom-30 left-1/2 -translate-x-1/2 z-30 flex flex-col bg-white border border-border-subtle shadow-lg rounded-lg p-4
                after:content-[''] 
                after:absolute 
                after:left-1/2 
                after:top-full 
                after:-translate-x-1/2 
                after:border-8 
                after:border-transparent 
                after:border-t-card
                after:shadow-lg">
                <h3 className="text-lg font-bold text-brand-primary mb-2">{menuMapping[parentMenu]?.title}</h3>
                <div className="flex flex-row space-y-1 gap-3">
                    {menuMapping[parentMenu]?.menus.map((menu: CustomLink) => {
                        return (
                            <SubMenuLinkButton link={menu} key={menu.name}></SubMenuLinkButton>
                        )
                    })}
                </div>
            </div>
        </>
    )
}