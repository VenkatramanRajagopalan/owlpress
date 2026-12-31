import Image from "next/image";
import AppImage from "../app-image";

export default function Logo({displayName, displayVersion}: Readonly<{displayName?: boolean, displayVersion?: boolean}>) {
    return (
        <div className="flex flex-row gap-2 items-center">
            <AppImage 
                src="/logo-small.png"
                alt="OwlPress Logo"
                width={40}
                height={40}
            ></AppImage>
            <div className="block">
                {displayName && <h1 className="text-md font-bold mb-1 leading-none md:text-lg">Owl<span className="text-brand-primary">Press</span></h1>}
                {displayVersion && <span className="block text-xs text-muted-foreground leading-none md:text-sm">v1.0</span>}
            </div>
        </div>
    )
}