'use client';

import clsx from "clsx";
import { usePathname } from "next/navigation";
import CustomLink from "../interface/link";
import Link from "next/link";

export default function SubMenuLinkButton({link}: Readonly<{link: CustomLink}>) {

    const pathname = usePathname();
    console.log(pathname);
    return (
        <Link key={link.name} href={link.href} className={clsx(
            'flex flex-col items-center justify-center p-2 transition w-40 border-border-subtle border rounded-lg',
            pathname === link.href ? 'bg-brand-primary-bg text-brand-primary border-brand-primary border rounded-lg' : 'hover:drop-shadow-4xl text-muted-foreground hover:border-brand-primary hover:text-brand-primary'
            )}>
            <link.icon className="h-5 w-5 hover:text-brand-primary" />
            <span className="mt-2 text-sm font-bold text-foreground">{link.label}</span>
            {link.description && <span className="text-center text-xs font-medium text-muted-foreground">{link.description}</span>}
        </Link>
    )
}