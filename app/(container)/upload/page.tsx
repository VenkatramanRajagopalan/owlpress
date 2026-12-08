'use client';

import DropZone from "@/app/ui/dropzone";

export default function UploadPage() {

    const onFileUpload = (files: FileList) => {
        console.log('Files uploaded:', files);
    }

    return (
        <DropZone onFileSelected={onFileUpload}></DropZone>
    );
}