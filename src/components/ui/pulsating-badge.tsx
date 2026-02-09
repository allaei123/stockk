"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface PulsatingBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    active?: boolean;
}

export function PulsatingBadge({
    className,
    active = true,
    children,
    ...props
}: PulsatingBadgeProps) {
    return (
        <span
            className={cn(
                "relative inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                active ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
                className
            )}
            {...props}
        >
            {active && (
                <span className="mr-1.5 flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
            )}
            {children}
        </span>
    );
}
