'use client';
import { useRouter } from "next/navigation";
import { useFileSession } from "../../ui/file-session-provider";
import { useEffect } from "react";
import UploadedSection from "@/app/ui/uploaded-files/uploaded-files-section";
import { StagedFile } from "@/app/shared/types/selected-file";
import ToolsSection from "@/app/ui/tools/tools-section";

export default function EditPageComponent() {
    
    const router = useRouter();
    const {selectedFiles, addFiles, clearFiles, removeFile, toggleFileSelection, selectAll} = useFileSession();
    
    useEffect(() => {
        if (selectedFiles.length === 0) {
            router.push('/upload');
        }
    }, [selectedFiles.length, router]);

    const onFileRemove = async (file: StagedFile) => {
        await removeFile(file.id);
    }

    const onFileSelected = async (file: StagedFile) => {
        await toggleFileSelection(file.id);
    }

    const onSelectAllToggle = async (status: boolean) => {
        await selectAll(status);
    }

    const appendFiles = async (files: File[]) => {
        await addFiles(files);
    }

    if (selectedFiles.length > 0) {
        return (
            <div className="m-8 md:mx-16">
                <div id="uploadedFilesContainer">
                    <UploadedSection onMoreFilesSelected={appendFiles} onSelectAllToggle={onSelectAllToggle} onFileSelectAction={onFileSelected} onFileRemoveAction={onFileRemove} filesList={selectedFiles}></UploadedSection>
                </div>
                <hr className="my-6 border-border-subtle"></hr>
                <div id="toolsContainer">
                    <ToolsSection selectedFiles={selectedFiles}></ToolsSection>
                </div>
            </div>
        )
    } else {
        return <div className="m-8 md:mx-16">No files selected, redirecting to upload page...</div>
    }

}