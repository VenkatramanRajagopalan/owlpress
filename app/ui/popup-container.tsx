import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function PopupContainer({backdropClick, children}: Readonly<{backdropClick: () => void, children: React.ReactNode}>) {
    
    return createPortal(
        <div className="flex items-center justify-center">
            <div onClick={backdropClick} className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            </div>
            <div className="h-full md:h-auto md:w-auto max-w-full md:max-w-3/4 rounded-xl bg-card p-6 shadow-xl z-52">
                {children}
            </div>
        </div>,
        document.body
    )
}