"use client";

import React from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Building2, MapPin, Globe, Users, Info } from "lucide-react";

interface CompanyProfileModalProps {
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

export function CompanyProfileModal({ profile }: CompanyProfileModalProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="link"
                    className="p-0 h-auto text-[11px] text-primary mt-4 block hover:no-underline hover:text-primary/80 font-bold uppercase tracking-widest"
                >
                    Read Full Profile
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-black/90 backdrop-blur-2xl border-white/10 text-white selection:bg-primary/30">
                <DialogHeader className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                            <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <DialogTitle className="text-xl font-black">{profile.companyName}</DialogTitle>
                            <DialogDescription className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
                                {profile.symbol} • {profile.sector} • {profile.industry}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="grid grid-cols-2 gap-4 my-6">
                    <InfoCard icon={<Users className="w-4 h-4 text-blue-400" />} label="CEO" value={profile.ceo || "N/A"} />
                    <InfoCard icon={<MapPin className="w-4 h-4 text-rose-400" />} label="Country" value={profile.country || "N/A"} />
                    <InfoCard icon={<Globe className="w-4 h-4 text-emerald-400" />} label="Website" value={profile.website || "N/A"} />
                    <InfoCard icon={<Info className="w-4 h-4 text-primary" />} label="Exchange" value="NYSE / NASDAQ" />
                </div>

                <div className="space-y-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        Company Narrative
                    </h3>
                    <ScrollArea className="h-[300px] w-full rounded-xl border border-white/5 bg-white/[0.02] p-4">
                        <div className="text-sm leading-relaxed text-muted-foreground/90 whitespace-pre-wrap">
                            {profile.description}
                        </div>
                    </ScrollArea>
                </div>

                <div className="mt-6 flex justify-end">
                    <Button variant="outline" className="border-white/10 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest" onClick={() => (document.querySelector('[data-state="open"]') as any)?.click()}>
                        Close Profile
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <div className="flex items-center gap-2 opacity-40">
                {icon}
                <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
            </div>
            <div className="text-xs font-bold truncate text-white/80">{value}</div>
        </div>
    );
}
