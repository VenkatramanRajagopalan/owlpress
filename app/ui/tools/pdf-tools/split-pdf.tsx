'use client';

import { SplitPdfInput } from "@/app/shared/types/processors";
import { StagedFile } from "@/app/shared/types/selected-file";
import { useState } from "react";
import PdfPreview from "../../uploaded-files/preview-pdf";

export default function SplitPdfConfig({selectedFiles, onChange}: Readonly<{selectedFiles: StagedFile[], onChange: (changes: SplitPdfInput) => void}>) {
    
    const [outputFileNames, setOutputFileNames] = useState(() => selectedFiles.map((file) => ``));
    const [fileIndices, setFileIndices] = useState(() => selectedFiles.map(file => ''));
    
    const onFileNameChange = (value: string, index: number) => {
        setOutputFileNames((fileNames) => {
            fileNames[index] = value;
            return fileNames;
        });
        emitValue();
    }

    const onFileIndicesChange = (value: string, index: number) => {
        setFileIndices((indices) => {
            indices[index] = value;
            return indices;
        });
        emitValue();
    }

    const emitValue = () => {
        onChange({
            files: selectedFiles,
            outputFileNames: outputFileNames,
            pageIndices: fileIndices
        });
    }

    return (
        <>
            <p className="text-foreground text-sm pb-4 font-medium">Note: Split pdfs ito multiple files based on the comma separated page numbers. You can also provide file names for each pdfs</p>
            <div className="flex flex-row items-center gap-6">
                {selectedFiles.map((file, index) => {
                    return (
                        <div key={file.id} className="border border-border-subtle rounded-xl flex flex-row items-center gap-4 p-4">
                            <PdfPreview file={file} isThumbnail={true}></PdfPreview>
                            <div className="flex flex-col gap-2">
                                <label title={file.name} className="text-md font-bold w-40 overflow-hidden text-ellipsis whitespace-nowrap text-brand-primary" htmlFor={`${file.id}name`}>{file.name}</label>
                                <input placeholder="Eg: file1, file2" className="w-40 h-8 border border-border-subtle rounded-lg px-3 py-2" type="text" name={`${file.id}name`} maxLength={25} defaultValue={outputFileNames[index]} onChange={(e) => onFileNameChange(e.target.value, index)}/>
                                <input placeholder="Eg: 1-4,5,7,9-20" className="w-40 h-8 border rounded-lg border-border-subtle px-3 py-1" type="text" name={`${file.id}indices`} maxLength={25} defaultValue={fileIndices[index]} onChange={(e) => onFileIndicesChange(e.target.value, index)}/>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}