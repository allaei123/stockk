"use client";

import { Search, Sparkles, TrendingUp, Cpu, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MagicCard } from "@/components/ui/magic-card";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const [search, setSearch] = useState("");
    const router = useRouter();

    const suggested = ["NVDA", "AAPL", "TSLA", "AMZN", "MSFT", "GOOGL"];

    const handleSearch = () => {
        if (search) {
            router.push(`/report/${search.toUpperCase()}`);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] max-w-4xl mx-auto space-y-12 px-4 animate-in fade-in zoom-in-95 duration-1000">
            {/* Mission Statement */}
            <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest active-glow">
                    <Sparkles className="w-3 h-3" /> AI-Powered Intelligence
                </div>
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                    Deep Equity Research <br />
                    <span className="text-muted-foreground/40 italic">Redefined by AI.</span>
                </h1>
                <p className="text-muted-foreground/60 text-lg max-w-xl mx-auto leading-relaxed">
                    Enter a ticker symbol to initiate comprehensive institutional-grade analysis,
                    financial modeling, and real-time strategic insights.
                </p>
            </div>

            {/* Central Search Node */}
            <MagicCard
                className="w-full max-w-2xl relative border-white/10 bg-white/[0.03] backdrop-blur-xl rounded-2xl"
                gradientColor="rgba(99, 102, 241, 0.35)"
                gradientOpacity={0.9}
                gradientSize={260}
            >
                <div className="relative flex items-center gap-2 p-2">
                    <div className="pl-4">
                        <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    </div>
                    <Input
                        placeholder="Enter ticker (e.g. NVDA, TSLA)..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value.toUpperCase())}
                        className="bg-transparent border-none focus-visible:ring-0 text-lg font-medium h-12"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSearch();
                            }
                        }}
                    />
                    <Button
                        disabled={!search}
                        onClick={handleSearch}
                        className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20 font-bold uppercase tracking-widest transition-all whitespace-nowrap"
                    >
                        Analyze <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </div>
                <kbd className="absolute right-36 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-muted-foreground font-mono transition-opacity group-focus-within:opacity-0 pointer-events-none">Enter</kbd>
            </MagicCard>

            {/* Suggested Shortcuts */}
            <div className="flex flex-wrap justify-center gap-3">
                <span className="w-full text-center text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest mb-2">Popular Instruments</span>
                {suggested.map((ticker) => (
                    <Link
                        key={ticker}
                        href={`/report/${ticker}`}
                        className="px-4 py-2 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/50 hover:bg-primary/5 transition-all text-sm font-bold text-muted-foreground hover:text-white"
                    >
                        {ticker}
                    </Link>
                ))}
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/5 w-full">
                <div className="flex flex-col items-center text-center space-y-2 text-wrap">
                    <div className="p-2 rounded-lg bg-white/5">
                        <Cpu className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-[10px] font-bold text-white uppercase tracking-wider">Deep Modeling</div>
                    <p className="text-[10px] text-muted-foreground/40">Multi-layered AI financial synthesis</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 text-wrap">
                    <div className="p-2 rounded-lg bg-white/5">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="text-[10px] font-bold text-white uppercase tracking-wider">Alpha Signals</div>
                    <p className="text-[10px] text-muted-foreground/40">Probability-weighted risk analysis</p>
                </div>
                <div className="flex flex-col items-center text-center space-y-2 text-wrap">
                    <div className="p-2 rounded-lg bg-white/5">
                        <Globe className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="text-[10px] font-bold text-white uppercase tracking-wider">Global Scope</div>
                    <p className="text-[10px] text-muted-foreground/40">Cross-market macroeconomic context</p>
                </div>
            </div>
        </div>
    );
}
