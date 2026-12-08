'use client';

import { DocumentTextIcon, PhotoIcon } from "@heroicons/react/24/solid";
import LinkButton from "./link-button";
import CustomLink from "../interface/link";
import { useEffect, useState } from "react";
import PopoverSubmenu from "./popover-submenu";
import { ROUTES } from "@/app/_constants/routes";
import { usePathname } from "next/navigation";

const links = [
    { name: 'pdf', href: ROUTES.PDFS, icon: DocumentTextIcon, label: "PDFs" },
    { name: 'images', href: ROUTES.IMAGES, icon: PhotoIcon, label: "Images" }
];

export default function Sidebar() {

    const pathname = usePathname();
    const [activeLink, setActiveLink] = useState<CustomLink | null>(null);

    const onHover = (link: CustomLink) => {
        setActiveLink(link);
    }

    const onMainMenuClick = (link: CustomLink) => {
        setActiveLink(link);
    }

    const closeSubMenu = () => {
        setActiveLink(null);
    }

    useEffect(() => {
        closeSubMenu();
    }, [pathname]);

    return (
        <>
            <div className="z-10 absolute transform -translate-x-1/2 flex flex-row bottom-5 left-1/2 gap-2 rounded-2xl bg-card shadow-2xl drop-shadow-brand-primary-bg p-2 border border-border-subtle ">
                {links.map((link) => {
                    return (
                        <LinkButton onMainMenuClick={onMainMenuClick} onMouseHover={onHover} link={link} key={link.name}></LinkButton>
                    )
                })}
            </div>
            {
                activeLink && (
                    <PopoverSubmenu onClickOutside={closeSubMenu} parentMenu={activeLink.name} key={activeLink.name}></PopoverSubmenu>
                )
            }
        </>
    )
}