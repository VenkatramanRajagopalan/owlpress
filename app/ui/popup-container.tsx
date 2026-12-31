import { XMarkIcon } from "@heroicons/react/16/solid";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function PopupContainer({backdropClick, children}: Readonly<{backdropClick: () => void, children: React.ReactNode}>) {
    
    return createPortal(
        <div className="flex items-center justify-center">
            <div onClick={backdropClick} className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            </div>
            <div className="fixed top-1/2 transform -translate-y-1/2 h-auto md:w-auto max-w-full md:max-w-3/4 rounded-xl bg-card p-6 shadow-xl z-52">
                {children}
                <button onClick={backdropClick} className="rounded-full border-border-subtle border absolute right-3 bg-card top-3 p-2 cursor-pointer hover:border-brand-primary">
                    <XMarkIcon className="text-foreground" width={20} height={20}></XMarkIcon>
                </button>
            </div>
            
        </div>,
        document.body
    )
}