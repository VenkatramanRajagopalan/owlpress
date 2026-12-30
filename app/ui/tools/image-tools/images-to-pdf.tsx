import { ImagesToPdfInput } from "@/app/shared/types/processors";
import ImageRearranger from "../sortable-image";
import { StagedFile } from "@/app/shared/types/selected-file";
import { useState } from "react";
import { DEFAULT_IMG_TO_PDF_FILENAME } from "@/app/shared/_constants/tools";

export default function ImagesToPdfConfig({selectedFiles, onChange}: Readonly<{selectedFiles: StagedFile[], onChange: (changes: ImagesToPdfInput) => void}>) {
   
    const [fileName, setFileName] = useState(DEFAULT_IMG_TO_PDF_FILENAME);
    const [sortedFiles, setSortedFiles] = useState(selectedFiles);

    const filesToDisplay = (): StagedFile[] => {
        return sortedFiles.filter(file => {
            return selectedFiles.some(item => item.id == file.id);
        });
    };
    
    const onFileSortChange = (files: StagedFile[]) => {
        setSortedFiles(files);
        emitValue(fileName, files);
    }

    const onFileNameChange = (name: string) => {
        setFileName(name);
        emitValue(name, sortedFiles);
    }

    const emitValue = (name: string, sortedFiles: StagedFile[]) => {
        onChange({
            files: sortedFiles,
            outputFileName: name
        });
    }

    // emitValue(fileName, sortedFiles);

    return (
        <div>
            <div className="flex flex-col gap-2 pb-3">
                <label htmlFor="fileName" className="text-foreground font-semibold text-md">Output filename:</label>
                <input className="border border-border-subtle rounded-lg px-3 py-2" type="text" name="fileName" maxLength={25} defaultValue={fileName} onChange={(e) => onFileNameChange(e.target.value)}/>
            </div>
            <div className="mb-2 text-sm font-bold">Rearrange the images based on your preference.</div>
            <ImageRearranger initialImages={filesToDisplay()} onSorted={onFileSortChange}></ImageRearranger>
        </div>
    )
}