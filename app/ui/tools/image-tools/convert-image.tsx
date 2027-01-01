import { ConvertImageInput, OutputImageFormat } from "@/app/shared/types/processors";
import { useState } from "react";
import { motion } from 'motion/react';
import { StagedFile } from "@/app/shared/types/selected-file";
import { DEFAULT_COMPRESSION_QUALITY_HIGH, DEFAULT_COMPRESSION_QUALITY_LOW, DEFAULT_CONVERT_FORMAT } from "@/app/shared/_constants/tools";
import clsx from "clsx";
import Slider from "../slider";

const conversionTypes = [
    {label: 'JPEG', value: 'image/jpeg', name: 'jpeg'},
    {label: 'PNG', value: 'image/png', name: 'png'},
    {label: 'WEBP', value: 'image/webp', name: 'webp'},
]

export default function ConvertImageConfig({selectedFiles, onChange}: Readonly<{selectedFiles: StagedFile[], onChange: (changes: ConvertImageInput) => void}>) {

    const [selected, setSelected] = useState(DEFAULT_CONVERT_FORMAT);
    
    const [retainQuality, setRetainQuality] = useState(true);
    
    const getFilesCountByType = selectedFiles.reduce((filePrev, fileCurrent) => {
        const fileType = `image/${fileCurrent.name.split('.')[1]}`;
        filePrev[fileType] = filePrev[fileType] ? filePrev[fileType] + 1 : 1;
        return filePrev;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }, {} as any);
    
    const onTargetFormatChange = (value: string) => {
        setSelected(value);
        emitValue(value, retainQuality);
    }
    
    const onQualityValueChange = (value: boolean) => {
        setRetainQuality(value);
        emitValue(selected, value);
    }

    const emitValue = (targetFormat: string, qualityRetain: boolean) => {
        onChange({
            files: selectedFiles,
            targetFormat: (targetFormat as OutputImageFormat),
            quality: qualityRetain ? DEFAULT_COMPRESSION_QUALITY_HIGH : DEFAULT_COMPRESSION_QUALITY_LOW
        });
    }

    // emitValue(selected, retainQuality);
    
    const uploadedFileTypes = Object.keys(getFilesCountByType);
    return (
        <>
            <fieldset id="convertImageFormatContainer" className="text-foreground">
                <legend key={'convertToLegend'} className="font-medium">Convert to:</legend>
                <div className="flex flex-row gap-4 py-2 rounder-3xl">
                    {
                        conversionTypes.map((option) => {
                            return (
                                <div key={option.value} className="flex items-center gap-2 relative px-3 py-1.5 bg-card rounded-3xl">
                                    {selected === option.value && (
                                        <motion.div
                                            layoutId="active-option"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                            className="bg-brand-primary absolute inset-0 rounded-3xl shadow-sm"
                                        />
                                    )}
                                    <input
                                        id={option.name}
                                        type="radio"
                                        name="shipping"
                                        value={option.value}
                                        checked={selected === option.value}
                                        onChange={(e) => {onTargetFormatChange(e.target.value)}}
                                        className="z-10 h-4 w-4 accent-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                                    />
                                    <label
                                        htmlFor={option.name}
                                        className={clsx(
                                            "text-sm z-10 cursor-pointer select-none",
                                            selected == option.value && 'text-white'
                                        )}
                                    >
                                        {option.label}
                                    </label>
                                </div>
                            )
                        })
                    }
                </div>
                {(uploadedFileTypes.length > 1) && uploadedFileTypes.includes(selected) ? <p className="text-muted-foreground text-sm font-semibold">Note: Some of the files are already in the selected format. Those files will be ignored when processing. Rest all files will be converted to the selected format.</p> : <></>}
                {(uploadedFileTypes.length == 1 && selected == uploadedFileTypes[0]) ? <p className="text-muted-foreground text-sm font-semibold">Note: All the files are already in the selected format. Please select another format to proceed with the processing.</p> : <></>}
                {/* <label htmlFor="formatOption">Convert to: </label>
                <input type="radio" name="targetFormat" value={'jpeg'}/> */}
            </fieldset>
            {/* <Slider min={10} max={100} step={10} value={quality} onSliderValueChange={onQualityValueChange}></Slider> */}
            <fieldset id="retainQualityContainer" className="text-foreground">
                <input type="checkbox" checked={retainQuality} onChange={(e) => onQualityValueChange(e.target.checked)} />
                <span className="ml-2 font-semibold text-sm">Retain quality</span><br></br>
                <span className="mt-1 mb-0 font-semibold text-xs">(Atmost quality of the images will be preserved while changing the format.)</span>
            </fieldset>
        </>
        
    )
}