'use client';

import { StagedFile } from "@/app/shared/types/selected-file";
import PreviewCard from "./preview-card";
import { PlusCircleIcon } from "@heroicons/react/24/outline";

export default function UploadedSection({filesList, onFileSelectAction, onFileRemoveAction, onSelectAllToggle, onMoreFilesSelected}: Readonly<{filesList: StagedFile[], onFileSelectAction: (file: StagedFile) => void, onFileRemoveAction: (file: StagedFile) => void, onSelectAllToggle: (status: boolean) => void, onMoreFilesSelected: (files: File[]) => void}>) {
    
    
    const selectedFiles = filesList.filter(file => file.isSelected);
    
    console.log('rending upload section', selectedFiles)

    const onToggleMasterSelect = () => {
        const selectedFiles = filesList.filter(file => file.isSelected);
        const isAllSelected = selectedFiles.length == filesList.length;
        onSelectAllToggle(!isAllSelected);
    }

    if (filesList.length > 0) {
        return (
            <div className="flex flex-col">
                <div id="uploadSectionHeader" className="mb-4 flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Uploaded Files <button className="ml-1 bg-none border-0 text-xs text-link cursor-pointer" onClick={() => onToggleMasterSelect()}>{selectedFiles.length == filesList.length ? "Unselect all" : "Select all"}</button> </h2>
                    <div className="header-btns">
                        <input onChange={(e) => onMoreFilesSelected(Array.from(e.target.files || []))} id="addMoreFile" type="file" capture="environment" accept="image/png image/jpeg image/svg+xml image/webp application/pdf" multiple className="hidden"></input>
                        <label htmlFor="addMoreFile" className="flex bg-brand-primary-trans text-brand-primary rounded-md border border-dashed px-4 py-1">
                            <span className="flex align-middle items-center gap-2">
                                <PlusCircleIcon className="h-4 w-4"></PlusCircleIcon>
                                Add files
                            </span>
                        </label>
                    </div>
                </div>
                <p className="mb-3">Only Selected files will be used for processing.</p>
                <div className="flex flex-row gap-6 w-full overflow-auto py-1 p-0.5">
                    {filesList.map((file) => {
                        return (
                            <PreviewCard onFileClicked={onFileSelectAction} onRemoveClicked={onFileRemoveAction} key={file.id} file={file}></PreviewCard>
                        );
                    })}
                </div>
            </div>
        )
    } else {
        return <div></div>
    }
}