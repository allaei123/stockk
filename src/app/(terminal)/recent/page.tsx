"use client";

import { History, Search, ArrowUpRight, Calendar, Sparkles } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RecentResearchPage() {
    // Mock simulation of search history
    const history = [
        { ticker: "NVDA", date: "2 Hours ago", summary: "Strong AI demand outlook for Q3...", type: "Institutional" },
        { ticker: "TSLA", date: "Yesterday", summary: "Margin compression risks noted...", type: "Deep Research" },
        { ticker: "PLTR", date: "2 days ago", summary: "Government contract expansion...", type: "Strategic" },
        { ticker: "AMD", date: "Feb 5, 2026", summary: "Competitive positioning vs NVDA...", type: "Tactical" },
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-10 py-10 px-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
                    <History className="w-3 h-3" /> Terminal History
                </div>
                <h1 className="text-4xl font-black tracking-tight text-white">Recent Research.</h1>
                <p className="text-muted-foreground/60 text-sm max-w-lg">
                    Re-examine your previous institutional-grade analyses and synthesized intelligence.
                </p>
            </div>

            <div className="grid gap-6">
                {history.map((item) => (
                    <MagicCard key={item.ticker} className="p-8 border-white/5 bg-white/[0.01] hover:bg-white/[0.02] transition-all group">
                        <div className="flex flex-col md:flex-row justify-between gap-6">
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-3">
                                    <div className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[9px] font-black text-primary uppercase tracking-tighter">
                                        {item.type}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground/40">
                                        <Calendar className="w-3 h-3" /> {item.date}
                                    </div>
                                </div>
                                <h2 className="text-2xl font-black text-white">${item.ticker}</h2>
                                <p className="text-sm text-muted-foreground/60 line-clamp-2 italic leading-relaxed">
                                    "{item.summary}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Link href={`/report/${item.ticker}`} className="w-full md:w-auto">
                                    <Button className="w-full h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20 font-bold uppercase tracking-widest text-[10px] gap-2">
                                        Open Terminal <ArrowUpRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </MagicCard>
                ))}
            </div>

            <div className="pt-10 flex flex-col items-center gap-6 border-t border-white/5">
                <div className="flex items-center gap-2 text-muted-foreground/30">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">AI Synthesis is active for all history</span>
                </div>
                <Link href="/dashboard">
                    <Button variant="ghost" className="text-muted-foreground hover:text-white gap-2">
                        <Search className="w-4 h-4" /> Start New Research
                    </Button>
                </Link>
            </div>
        </div>
    );
}
