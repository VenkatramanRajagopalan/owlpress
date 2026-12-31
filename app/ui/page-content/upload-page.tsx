'use client';

import DropZone from "@/app/ui/dropzone";
import { useFileSession } from "../file-session-provider";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { APPLICABLE_FILE_TYPES } from "@/app/shared/_constants/tools";

export default function UploadPageComponent() {

    const {setFiles, isLoading} = useFileSession();
    const [isProcessing, setIsProcessing] = useState(false);
    const [showError, setShowError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const router = useRouter();

    const onFileUpload = async (files: FileList) => {
        console.log('Files uploaded:', files);
        if (files.length > 0) {
            const applicableTypesSelected = Array.from(files).every((file) => APPLICABLE_FILE_TYPES.indexOf(file.type) >= 0);
            setIsProcessing(true);
            await setFiles(Array.from(files));
            setIsProcessing(false);
            if (applicableTypesSelected) {
                setShowError(false);
                setErrorMessage('');
                router.push('/edit');
            } else {
                setShowError(true);
                setErrorMessage(`Please select only supported file types: png, jpeg, svg, pdf`);
                setTimeout(() => {
                    setShowError(false);
                }, 3000);
            }
        }
    }

    return (
        <>
            {showError && (
                <div className="absolute bottom-10 right-10 border border-app-error-foreground z-10 w-auto px-6 py-3 bg-app-error-bg rounded-xl">
                    <span className="text-app-error-foreground font-semibold">{errorMessage}</span>
                </div>
            )}
            <DropZone processingFile={isLoading || isProcessing} onFileSelected={onFileUpload}></DropZone>
        </>
    );
}