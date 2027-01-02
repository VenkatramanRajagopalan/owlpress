'use client';

import { ToolItem } from "@/app/shared/types/link";
import { StagedFile } from "@/app/shared/types/selected-file";
import DynamicPanel from "./dynamic-panel";
import { AbstractInput, ProcessedResult } from "@/app/shared/types/processors";
import { abstractProcessor, downloadFile } from "@/app/lib/abstract-processor";
import { useRef, useState } from "react";
import { getInitialToolConfig as getUpdatedToolConfig } from "@/app/lib/general-utils";
import { TOOLS_NAME } from "@/app/shared/_constants/tools";
import FeedbackBanner from "../feedback-banner";
import { FEEDBACK_TYPE } from "@/app/shared/_constants/feedback";

const IN_PROGRESS_TOOLS = [TOOLS_NAME.COMPRESS_PDF, TOOLS_NAME.PDF_TO_IMAGES]

export default function ToolsControlPanel({tool, selectedFilesToEdit}: Readonly<{tool: ToolItem, selectedFilesToEdit: StagedFile[]}>) {
    
    const appliedConfig = useRef<AbstractInput>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [feedbackMsg, setFeedbackMsg] = useState({msg: '', type: FEEDBACK_TYPE.NEUTRAL});

    const onToolConfiChange = (changeEvent: AbstractInput) => {
        console.log(changeEvent);
        appliedConfig.current = changeEvent;
    }

    const onDownloadBtnClick = async () => {
        setFeedbackMsg({msg: '', type: FEEDBACK_TYPE.NEUTRAL});
        setIsLoading(true);
        const {abstractInput, errorMsg} = getUpdatedToolConfig(tool, selectedFilesToEdit, appliedConfig.current);
        if (errorMsg) {
            setIsLoading(false);
            setFeedbackMsg({msg: errorMsg, type: FEEDBACK_TYPE.ERROR});
        } else {
            appliedConfig.current = abstractInput;
            const processedOutput = await applyConfig();
            console.log(processedOutput);
            downloadFile(processedOutput);
            setIsLoading(false);
            setFeedbackMsg({msg: 'Successfully downloaded your file', type: FEEDBACK_TYPE.SUCCESS});
        }
    }

    const applyConfig = (): Promise<ProcessedResult> => {
        return abstractProcessor(tool, appliedConfig.current as AbstractInput);
    }

    const applicableFilesForTool = selectedFilesToEdit.length > 0 ? selectedFilesToEdit.filter(file => file.kind == tool.category) : [];

    return (
        <>
            <div className="flex flex-col w-full">
                <div className="p-4 flex flex-row gap-3 items-center pb-4 border-b border-border-subtle">
                    <span className="bg-brand-primary-trans p-1 rounded-md border border-brand-primary"><tool.icon className="h-7 w-7 text-brand-primary"></tool.icon></span>
                    <span className="flex flex-col">
                        <h3 className="text-md font-semibold text-foreground">{tool.label}</h3>
                        <span className="text-xs font-medium text-muted-foreground">{tool.descLong}</span>
                    </span>
                </div>
                <div className="flex-2 p-4">
                    <DynamicPanel selectedFiles={applicableFilesForTool} tool={tool} onToolConfigChange={onToolConfiChange}></DynamicPanel>
                </div>
                <div id="panel-footer" className="flex justify-end p-4">
                    <button disabled={isLoading || IN_PROGRESS_TOOLS.indexOf(tool.name) >= 0} onClick={onDownloadBtnClick} className="disabled:pointer-events-none disabled:opacity-50 cursor-pointer flex px-3 py-2 align-middle rounded-lg bg-brand-primary text-white hover:scale-105 transition-all duration-300">
                        {isLoading && <svg aria-label="loading" className="mr-2 animate-spin size-5" viewBox="0 0 24 24">
                            <circle fill="none" className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>}
                        {!isLoading ? <span>Apply & Download</span> : <span>Processing...</span>}
                    </button>
                </div>
            </div>
            {feedbackMsg.msg != '' && <FeedbackBanner onFeedbackClose={() => setFeedbackMsg({msg: '', type: FEEDBACK_TYPE.NEUTRAL})} msg={feedbackMsg.msg} type={feedbackMsg.type} autoHide={true}></FeedbackBanner>}
        </>
    )
}