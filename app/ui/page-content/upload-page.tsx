'use client';

import DropZone from "@/app/ui/dropzone";
import { useFileSession } from "../file-session-provider";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { APPLICABLE_FILE_TYPES } from "@/app/shared/_constants/tools";
import FeedbackBanner from "../feedback-banner";
import { FEEDBACK_TYPE } from "@/app/shared/_constants/feedback";

export default function UploadPageComponent() {

    const {setFiles, isLoading} = useFileSession();
    const [isProcessing, setIsProcessing] = useState(false);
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
                setErrorMessage('');
                router.push('/edit');
            } else {
                setErrorMessage(`Please select only supported file types: png, jpeg, svg, pdf`);
            }
        }
    }

    return (
        <>
            <FeedbackBanner onFeedbackClose={() => setErrorMessage('')} msg={errorMessage} type={FEEDBACK_TYPE.ERROR} autoHide={true}></FeedbackBanner>
            <DropZone processingFile={isLoading || isProcessing} onFileSelected={onFileUpload}></DropZone>
        </>
    );
}