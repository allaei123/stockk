"use client";
import { Info } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { Badge } from "@/components/ui/badge";
import { CompanyProfileModal } from "@/components/ui/CompanyProfileModal";

interface CompanyNarrativeProps {
    profile: {
        companyName: string;
        symbol: string;
        description: string;
        sector: string;
        industry: string;
        country: string;
        ceo: string;
        website: string;
    };
}

export function CompanyNarrative({ profile }: CompanyNarrativeProps) {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Company Narrative
                </h3>
            </div>
            <MagicCard className="p-6 bg-white/[0.02] border-white/5 leading-relaxed text-[13px] text-muted-foreground/80 shadow-lg">
                <div className="mb-6 flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-primary/20 text-primary text-[9px] font-black uppercase">
                        {profile.sector}
                    </Badge>
                    <Badge variant="outline" className="border-white/10 text-muted-foreground text-[9px] font-black uppercase">
                        {profile.industry}
                    </Badge>
                </div>
                {profile.description?.slice(0, 400)}...
                <CompanyProfileModal profile={profile} />
            </MagicCard>
        </div>
    );
}
