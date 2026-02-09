"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Building2, TrendingUp, Info, Newspaper, BarChart3 } from "lucide-react";

interface SectionHeaderProps {
    translationKey: "marketTrajectory" | "coreFundamentals" | "companyNarrative" | "aiIntelligence" | "newsStream" | "financialPerformance";
    icon: "building" | "trending" | "info" | "news" | "chart";
}

const iconMap = {
    building: Building2,
    trending: TrendingUp,
    info: Info,
    news: Newspaper,
    chart: BarChart3,
};

const iconColorMap = {
    building: "text-blue-400",
    trending: "text-emerald-400",
    info: "text-emerald-400",
    news: "text-purple-400",
    chart: "text-amber-400",
};

export function SectionHeader({ translationKey, icon }: SectionHeaderProps) {
    const { t } = useLanguage();
    const Icon = iconMap[icon];
    const colorClass = iconColorMap[icon];

    return (
        <div className="flex items-center gap-2">
            <Icon className={`w-4 h-4 ${colorClass}`} />
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {t(translationKey)}
            </h3>
        </div>
    );
}
