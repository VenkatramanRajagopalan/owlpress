'use client';

import { ToolItem } from "@/app/shared/types/link";
import { StagedFile } from "@/app/shared/types/selected-file";
import { ArrowsPointingInIcon, ArrowsRightLeftIcon, DocumentMinusIcon, DocumentPlusIcon, Square3Stack3DIcon } from "@heroicons/react/24/solid";
import ToolButton from "./tool-button";
import ToolsControlPanel from "./tools-control-panel";
import { useState } from "react";
import { TOOLS_NAME } from "@/app/shared/_constants/tools";

const imagesMenus: ToolItem[] = [
    { name: TOOLS_NAME.COMPRESS_IMAGE, icon: ArrowsPointingInIcon, category: 'image', label: "Compress Images", description: "Reduce size instantly", descLong: "Shrink image file sizes locally in your browser by adjusting quality while keeping images sharp." },
    { name: TOOLS_NAME.CONVERT_IMAGE, icon: ArrowsRightLeftIcon, category: 'image', label: "Convert Format", description: "PNG, JPEG, WEBP, SVG", descLong: "Switch images between PNG, JPEG and WEBP formats right on your device with no server uploads." },
    { name: TOOLS_NAME.IMAGE_TO_PDF, icon: Square3Stack3DIcon, category: 'image', label: "Images to PDF", description: "Merge images into a PDF", descLong: "Arrange and combine your selected images into a single downloadable PDF document locally." }
]

const pdfMenus: ToolItem[] = [
    { name: TOOLS_NAME.COMPRESS_PDF, icon: ArrowsPointingInIcon, category: 'pdf', label: "Compress PDF", description: "Compress without losing quality", descLong: "Reduce PDF document size in your browser while preserving text clarity and layout quality." },
    { name: TOOLS_NAME.PDF_TO_IMAGES, icon: ArrowsRightLeftIcon, category: 'pdf', label: "PDF to Images", description: "Extract Pages as JPG or PNG", descLong: "Render PDF pages locally and export them as individual JPG or PNG image files." },
    { name: TOOLS_NAME.MERGE_PDF, icon: DocumentPlusIcon, category: 'pdf', label: "Merge PDFs", description: "Combine multiple PDFs into one", descLong: "Combine multiple PDF files into one unified document directly in your browser." },
    { name: TOOLS_NAME.SPLIT_PDF, icon: DocumentMinusIcon, category: 'pdf', label: "Split PDF", description: "Extract pages into separate files", descLong: "Separate selected pages or page ranges from a PDF into individual files locally." }
]

export default function ToolsSection({selectedFiles}: Readonly<{selectedFiles: StagedFile[]}>) {
    const selectedFilesToEdit = selectedFiles.filter(file => file.isSelected);
    const isImageFilesSelected = selectedFilesToEdit.some(file => file.kind == 'image');
    const tools = isImageFilesSelected ? imagesMenus : pdfMenus;
    console.log(isImageFilesSelected, 'file type is image', tools);

    const [selectedTool, setSelectedTool] = useState(tools[0]);

    const toolsElement = tools.map((tool, index) => {
        return (
            <ToolButton isActive={selectedTool.name == tool.name} onToolSelected={setSelectedTool} key={tool.name} toolItem={tool}></ToolButton>
        )
    });
    if (selectedFilesToEdit.length > 0) {
        return (
            <div id="toolsSection" className="">
                <div id="toolsCard" className="flex-col flex gap-4 md:flex-row">
                    <div id="toolNavigationButtons" className="gap-2 p-3 bg-preview-card rounded-xl flex flex-col transition duration-200">
                        <h2 className="text-lg font-semibold">Tools</h2>
                        <div className="flex flex-row md:flex-col gap-2 w-full overflow-auto pb-2">
                            {toolsElement}
                        </div>
                    </div>
                    <div id="toolControlPanel" className="transition bg-preview-card rounded-xl flex flex-1">
                        <ToolsControlPanel selectedFilesToEdit={selectedFilesToEdit} tool={selectedTool}></ToolsControlPanel>
                    </div>
                </div>
            </div>
        )
    } else {
        return <div>Please select one or more files from the list for editing</div>
    }
}