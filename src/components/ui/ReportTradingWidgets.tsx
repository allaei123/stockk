"use client";

import { useState } from "react";
import { TrendingUp, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magic-card";
import { TradingViewTechnicalWidget } from "@/components/charts/TradingViewTechnicalWidget";
import { TradingViewFinancialsWidget } from "@/components/charts/TradingViewFinancialsWidget";

export function ReportTradingWidgets({ ticker }: { ticker: string }) {
    const [showWidgets, setShowWidgets] = useState(false);

    if (!showWidgets) {
        return (
            <MagicCard className="p-4 border-white/10 bg-white/[0.02]">
                <div className="flex items-center justify-between gap-3">
                    <div className="text-[11px] text-muted-foreground">
                        TradingView widgets are loaded on demand to reduce initial requests.
                    </div>
                    <Button
                        onClick={() => setShowWidgets(true)}
                        className="h-8 bg-primary hover:bg-primary/90 text-white text-[11px] font-bold uppercase tracking-wide px-3"
                    >
                        Load Widgets
                    </Button>
                </div>
            </MagicCard>
        );
    }

    return (
        <div className="space-y-4">
            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Technical Indicators</h3>
                </div>
                <MagicCard className="p-3 bg-black/30 border-white/5">
                    <TradingViewTechnicalWidget ticker={ticker} />
                </MagicCard>
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Financials Snapshot</h3>
                </div>
                <MagicCard className="p-3 bg-black/30 border-white/5">
                    <TradingViewFinancialsWidget ticker={ticker} />
                </MagicCard>
            </div>
        </div>
    );
}

