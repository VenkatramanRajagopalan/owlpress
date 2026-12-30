'use client';

import Image from "next/image";
import { useState } from "react";
import PopupContainer from "./popup-container";
import AppImage from "./app-image";

interface PopupProps extends React.ComponentPropsWithoutRef<typeof Image> {
    width?: number;
    height?: number;
    src: string;
    allowPopup: boolean;
    alt: string;
    className?: string;
}

export default function ImageWithPopup({width, height, src, allowPopup, alt, className = '', ...rest}: Readonly<PopupProps>) {
    
    const [showPopup, setShowPopup] = useState(false);

    const onImageClick = () => {
        if (allowPopup) {
            setShowPopup(!showPopup);
        }
    }

    const onbackdropClick = () => {
        setShowPopup(false);
    }

    return (
        <>
            <AppImage {...rest} onClick={onImageClick} src={src} alt={alt} width={width} height={height} className={`${className} cursor-pointer`}></AppImage>
            {showPopup && <PopupContainer backdropClick={onbackdropClick}>
                <AppImage src={src} alt={alt} width='250' height='200' className="w-230 h-130 object-contain"></AppImage>
            </PopupContainer>}
        </>
    )
}