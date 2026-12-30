'use client';

import { DEFAULT_SPLIT_PDF_FILENAME_PREFIX } from "@/app/shared/_constants/tools";
import { SplitPdfInput } from "@/app/shared/types/processors";
import { StagedFile } from "@/app/shared/types/selected-file";
import { useState } from "react";

export default function SplitPdfConfig({selectedFiles, onChange}: Readonly<{selectedFiles: StagedFile[], onChange: (changes: SplitPdfInput) => void}>) {
    
    const [outputFileNames, setOutputFileNames] = useState(() => selectedFiles.map((file) => `${DEFAULT_SPLIT_PDF_FILENAME_PREFIX}${file.name}`));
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

    // emitValue();

    return (
        <div>
            {selectedFiles.map((file, index) => {
                return (
                    <div key={file.id} className="flex flex-row align-middle justify-between mb-4">
                        <label title={file.name} className="text-md font-semibold w-40 overflow-hidden text-ellipsis whitespace-nowrap" htmlFor={`${file.id}name`}>{file.name}</label>
                        <input className="border border-border-subtle rounded-lg px-3 py-2" type="text" name={`${file.id}name`} maxLength={25} defaultValue={outputFileNames[index]} onChange={(e) => onFileNameChange(e.target.value, index)}/>
                        <input placeholder="Eg: 1-4,5,7,9-20" className="border border-border-subtle rounded-lg px-3 py-2" type="text" name={`${file.id}indices`} maxLength={25} defaultValue={fileIndices[index]} onChange={(e) => onFileIndicesChange(e.target.value, index)}/>
                    </div>
                )
            })}
        </div>
    )
}