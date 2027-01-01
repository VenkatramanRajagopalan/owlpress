import React from "react";
import { TOOLS_NAME } from "../_constants/tools";

export interface CustomLink {
    name: string;
    href: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    label: string;
    description?: string;
}

export interface ToolItem {
    name: TOOLS_NAME;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    label: string;
    category: 'image' | 'pdf';
    description?: string;
    descLong?: string;
}