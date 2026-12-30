import Image from "next/image";
import PopupContainer from "../popup-container";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { LockClosedIcon } from "@heroicons/react/16/solid";
import AppImage from "../app-image";

const steps = [
    {
        id: 1,
        title: '1. Pick your files',
        desc: 'Choose PDFs or images from your device',
        img: '/pick-files.png'
    },
    {
        id: 2,
        title: '2. Edit locally',
        desc: 'All edits happen right inside your browser using WebAssembly',
        img: '/process-files.png'
    },
    {
        id: 3,
        title: '3. Save instantly',
        desc: 'Download privately and instantly',
        img: '/download-files.png'
    },

]

export default function HowItWorks({onBackDropClick}: {onBackDropClick: () => void}) {
    return (
        <div>
            <PopupContainer backdropClick={onBackDropClick}>
                <div className="relative flex flex-col gap-2 items-center">
                    <button onClick={onBackDropClick} className="rounded-full border-border-subtle border absolute right-1 top-1 p-2 cursor-pointer hover:border-brand-primary">
                        <XMarkIcon className="text-foreground" width={20} height={20}></XMarkIcon>
                    </button>
                    <div className="flex flex-row gap-4 justify-center items-center">
                        <AppImage src="/logo-small.svg" width={50} height={50} alt="Owlpress" className="hidden md:block w-10 md:w-15"></AppImage>
                        <h2 className="text-2xl text-brand-primary font-bold md:text-4xl">How OwlPress works</h2>
                    </div>
                    <span className="flex gap-1 items-center leading-none py-1 bg-brand-primary rounded-md text-sm text-white px-2">
                        <LockClosedIcon width={12} height={12}></LockClosedIcon> Your files never leave your device
                    </span>
                    <div className="flex flex-col md:flex-row gap-8 mt-6">
                        {
                            steps.map(step => {
                                return (
                                    <div key={step.id} className="align-middle items-center flex-1 px-3 py-4 flex flex-col border-2 border-border-subtle bg-card rounded-xl">
                                        <h3 className="text-lg font-medium text-brand-primary">{step.title}</h3>
                                        <AppImage src={step.img} width={160} height={160} alt={step.title} className="w-20 md:w-40"></AppImage>
                                        <span className="text-center text-sm font-medium">{step.desc}</span>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </PopupContainer>
        </div>
    )
}