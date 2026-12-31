'use client';

import { StagedFile } from "@/app/shared/types/selected-file"
import React, { useEffect, useRef, useState } from "react";
import * as pdfjsLib from 'pdfjs-dist';

export default function PdfPreview({file, isThumbnail, height=100, width=100, cacheKey}: Readonly<{file: StagedFile, isThumbnail: boolean, height?: number, width?: number, cacheKey?: string}>) {

    const [isError, setIsError] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    
    useEffect(() => {
        let isCancelled = false;

        async function renderPdf() {
            try {
                const loadingTask = pdfjsLib.getDocument({url: file.previewUrl});
                const pdf = await loadingTask.promise;
                
                // Load the first page
                const page = await pdf.getPage(1);
                const viewport = page.getViewport({ scale: isThumbnail ? 0.25 : 1 });
    
                const canvas = canvasRef.current;
                if (!canvas || isCancelled) return;
    
                const context = canvas.getContext("2d");
                if (!context) return;
    
                /* canvas.height = viewport.height;
                canvas.width = viewport.width; */
    
                await page.render({
                    canvasContext: context,
                    viewport,
                    canvas: canvasRef.current
                }).promise;
            } catch {
                if (!isCancelled) setIsError(true);
            }
        }

        void renderPdf();

        return () => {
            isCancelled = true;
        };
    });

    if (isError) {
        return (
            <div className="flex h-24 w-20 items-center justify-center rounded border text-xs">
                PDF
            </div>
        )
    } else {
        return <canvas ref={canvasRef} height={height} width={width} />;
    }

}