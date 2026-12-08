'use client';

import clsx from "clsx";
import { usePathname } from "next/navigation";
import CustomLink from "../interface/link";

export default function LinkButton({link, onMouseHover, onMouseLeave, onMainMenuClick}: Readonly<{link: CustomLink, onMouseHover?: (link: CustomLink) => void, onMouseLeave?: (link: CustomLink) => void, onMainMenuClick?: (link: CustomLink) => void}>) {
    
    const pathname = `/${usePathname().split('/')[1]}`;
    
    const onHover = () => {
        if (onMouseHover) {
            onMouseHover(link);
        }
    }
    const onLeave = () => {
        if (onMouseLeave) {
            onMouseLeave(link);
        }
    }
    const onClick = () => {
        if (onMainMenuClick) {
            onMainMenuClick(link);
        }
    }
    
    return (
        <button onClick={onClick} key={link.name} onMouseEnter={onHover} onMouseLeave={onLeave} className={clsx(
            'flex flex-col items-center justify-center p-2 transition w-25 cursor-pointer',
            (pathname == link.href) ? 'bg-brand-primary-bg text-brand-primary border-brand-primary border rounded-lg hover:text-brand-primary' : 'text-muted-foreground hover:text-foreground'
            )}>
            <link.icon className="h-5 w-5" />
            <span className="mt-2 text-sm">{link.label}</span>
            {link.description && <span className="mt-2 text-sm">{link.description}</span>}
        </button>
    )
}