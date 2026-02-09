"use client";

import { StockAlertsPanel } from "@/components/ui/StockAlertsPanel";

export default function AlertsPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8 py-10 px-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="space-y-2">
                <h1 className="text-4xl font-black tracking-tight text-white">Alert Center.</h1>
                <p className="text-muted-foreground/60 text-sm max-w-2xl">
                    Create and manage advanced stock alerts across your tracked symbols.
                </p>
            </div>
            <StockAlertsPanel />
        </div>
    );
}

