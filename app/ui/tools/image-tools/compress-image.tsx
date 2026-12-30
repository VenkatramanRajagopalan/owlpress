import { CompressImageInput } from "@/app/shared/types/processors";
import Slider from "../slider";
import { useEffect, useState } from "react";
import { DEFAULT_COMPRESSION_QUALITY_HIGH } from "@/app/shared/_constants/tools";
import { StagedFile } from "@/app/shared/types/selected-file";

export default function CompressImageConfig({selectedFiles, onChange}: Readonly<{selectedFiles: StagedFile[], onChange: (changes: CompressImageInput) => void}>) {

    const [quality, setQuality] = useState(DEFAULT_COMPRESSION_QUALITY_HIGH*100);

    const onQualityValueChange = (value: string) => {
        setQuality(Number.parseFloat(value));
        emitValue(value);
    }

    const emitValue = (value: string) => {
        onChange({
            files: selectedFiles,
            quality: Number.parseFloat(value)/100
        });
    }

    // emitValue(`${quality}`);

    return (
        <Slider min={10} max={100} step={10} value={quality} onSliderValueChange={onQualityValueChange}></Slider>
    )
}