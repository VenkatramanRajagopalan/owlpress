'use client';

import clsx from "clsx";
import {ToolItem} from "../../shared/types/link";
import {motion} from 'motion/react';

export default function ToolButton({toolItem, onToolSelected, isActive}: Readonly<{toolItem: ToolItem, onToolSelected: (toolItem: ToolItem) => void, isActive: boolean}>) {

    return (
        <div className="">
            <button onClick={() => onToolSelected(toolItem)} className={clsx(
                    'border-border-subtle border flex flex-col rounded-md items-start p-2 transition w-45 relative md:w-60',
                    isActive ? 'text-white' : ' text-muted-foreground border'
                )}>
                    {/* Your conditional background div */}
                    {isActive && (
                    <motion.div
                        layoutId="active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="bg-brand-primary absolute inset-0 rounded-md shadow-sm"
                    />
                    )}

                    {/* Text stays above the background */}
                    <div className="flex flex-row z-10 gap-2 items-center">
                        <toolItem.icon className="h-6 w-6" />
                        <span className="flex flex-col overflow-hidden text-ellipsis">
                            <span className={clsx(
                                'text-sm font-bold text-foreground flex',
                                isActive ? 'text-white' : 'text-foreground'
                            )}>{toolItem.label}</span>
                            {toolItem.description && <span title={toolItem.description} className="w-3/4 mt-1 text-sm overflow-hidden text-ellipsis whitespace-nowrap md:w-full">{toolItem.description}</span>}
                        </span>
                    </div>
            </button>
        </div>
    )
}