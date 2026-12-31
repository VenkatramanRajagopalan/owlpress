'use client';

import AppImage from "@/app/ui/app-image";
import { useRouter } from "next/navigation";
import AppHeader from "../header/header";

export default function HomePageComponent() {

    const router = useRouter();
    
    const onStartUploadClick = () => {
        router.push('/upload/');
    }
    
    return (
        <>
            <AppHeader></AppHeader>
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 text-center -translate-y-1/2 flex items-center flex-col gap-4 w-full md:w-1/2 px-4">
                <AppImage src='/dropzone-vector.svg' alt="Owlpress" width={120} height={120}></AppImage>
                <h1 className="md:text-4xl text-lg text-foreground">Compress, convert, merge, and split files, right in your browser.</h1>
                <p className="text-sm text-muted-foreground">Process every image and PDF locally &#45;&#45; no upload queues, no backend storage and no account walls.</p>
                <button className="px-6 py-2 rounded-xl text-white bg-brand-primary flex cursor-pointer hover:scale-110 transition-all" onClick={onStartUploadClick}>Start uploading</button>
            </div>
        </>
    )
}