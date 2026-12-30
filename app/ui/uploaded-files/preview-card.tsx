import { StagedFile } from "@/app/shared/types/selected-file";
import Image from "next/image";
import Tag from "../tag";
import { CheckCircleIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { CheckCircleIcon as CheckCircleIconOutline } from "@heroicons/react/24/outline";
import clsx from "clsx";
import PdfPreview from "./preview-pdf";
import ImageWithPopup from "../image-with-popup";

export default function PreviewCard({file, onFileClicked, onRemoveClicked}: Readonly<{file: StagedFile, onFileClicked: (file: StagedFile) => void, onRemoveClicked: (file: StagedFile) => void}>) {
    return (
        <div className={
            clsx(
                "border-border-subtle bg-preview-card border rounded-lg p-3 pb-4 flex flex-col w-45 min-w-45 relative transition duration-400 hover:drop-shadow-xl hover:drop-shadow-app-shadow hover:shadow-lg",
                file.isSelected ? 'outline-1 outline-brand-primary' : 'outline-none'
            )
        }>
            <div className="rounded-md bg-preview-card-img self-center w-full flex justify-center">
                {file.kind == 'image' ? <ImageWithPopup allowPopup={true} src={file.previewUrl} alt={file.file.name} width={180} height={50} className="h-25 w-auto object-contain"></ImageWithPopup> :
                    // <iframe src={file.previewUrl} className="h-20 w-45" title={file.name}></iframe>
                    <PdfPreview file={file} isThumbnail={true}></PdfPreview>
                }
            </div>
            <div className="pt-1 align-middle flex items-center gap-1 cursor-pointer">
                {file.isSelected ? <CheckCircleIcon className="text-brand-primary" width={15} height={15}></CheckCircleIcon> : <CheckCircleIconOutline className="text-muted-foreground" width={15} height={15}></CheckCircleIconOutline>}
                <button title={file.name} onClick={() => onFileClicked(file)} className="whitespace-nowrap cursor-pointer flex-2 w-3/4 bg-transparent border-0 text-sm text-link overflow-hidden text-ellipsis text-left font-semibold">
                    {file.name}
                </button>
            </div>
            <div className="flex flex-row justify-between items-center pt-0.5">
                <span className="text-sm">{file.size}</span>
                <Tag text={file.kind}></Tag>
            </div>
            {/* <button onClick={() => onFileClicked(file)} className="rounded-xl bg-card border-border-subtle absolute top-2 left-2 border">
                
            </button> */}
            <button id="removeFile" onClick={() => onRemoveClicked(file)} className="cursor-pointer rounded-xl bg-card text-foreground border-border-subtle absolute top-1 right-1 p-0.5 border hover:bg-brand-primary hover:text-white">
                <XMarkIcon width={15} height={15}></XMarkIcon>
            </button>
        </div>
    )
}