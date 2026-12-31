'use client';

import Image from "next/image";
import { ChangeEvent, useState } from "react";
import AppImage from "./app-image";

export default function DropZone({processingFile, onFileSelected}: Readonly<{processingFile: boolean, onFileSelected: (files: FileList) => void}>) {
    const [isDragging, setIsDragging] = useState(false);
    
    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        onFileSelected(event.dataTransfer.files);
    }

    const onFileInputSelected = (event: ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        console.log(event);
        onFileSelected(event.target.files as FileList);
    }

    return (
        <div onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleDrop(e); }}
            className={`transition-all duration-300 fixed rounded-2xl h-1/2 md:h-3/4 w-3/4 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
                isDragging
                ? 'scale-[1.01] shadow-lg shadow-brand-primary-bg'
                : ''
            }`} >
            {/* <h2 className="text-2xl font-bold text-brand-primary mb-4">Selected Tool</h2> */}
            <div className="bg-card h-full border border-border-subtle rounded-2xl p-6 drop-shadow-md">
                <div className="flex align-middle justify-center gap-2 h-full border-3 border-dashed border-brand-primary-bg bg-background rounded-xl p-4">
                    <div className="h-fit self-center justify-center gap-2 align-middle items-center flex flex-col md:flex-row">
                        <AppImage src="/dropzone-vector.svg" alt="Dropzone Icon" width={130} height={130} className="mx-auto my-auto"></AppImage>
                        <div className="ml-4 flex flex-col items-start md:text-left">
                            <h2 className="text-xl pb-2 font-bold text-foreground md:text-3xl">Drag & drop Image or PDF files here to begin</h2>
                            <p className="pb-4 text-muted-foreground text-xs md:text-sm">Supports JPG, PNG, SVG, WEBP, PDFs (Up to 100MB)</p>
                            <input disabled={processingFile} id="fileInput" accept="image/png image/jpeg image/svg+xml image/webp application/pdf" onChange={onFileInputSelected} multiple name="filesToEdit" type="file" className="hidden" />
                            <label htmlFor="fileInput" className="transition-colors bg-card px-4 py-1 text-sm font-medium rounded-lg border border-border-subtle hover:bg-brand-primary hover:text-white">Browse Files from Device</label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}