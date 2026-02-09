"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { MagicCard } from "@/components/ui/magic-card";

interface MetricCardProps {
    label: "peRatio" | "priceBook" | "employees" | "marketCap" | "divYield" | "profitMargin" | "fiftyTwoWeekHigh" | "fiftyTwoWeekLow";
    value: string;
    subValue?: string;
}

export function TranslatedMetricCard({ label, value, subValue }: MetricCardProps) {
    const { t } = useLanguage();

    return (
        <MagicCard className="p-4 bg-white/[0.02] border-white/5 text-center space-y-1">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-bold">
                {t(label)}
            </div>
            <div className="text-xl font-black text-white">{value}</div>
            {subValue && (
                <div className="text-[9px] text-muted-foreground/40">{subValue}</div>
            )}
        </MagicCard>
    );
}
