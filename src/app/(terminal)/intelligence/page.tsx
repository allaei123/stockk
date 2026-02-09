"use client";

import { Sparkles, Bot, Zap, ShieldCheck, Brain, Rocket, ArrowRight } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { Button } from "@/components/ui/button";

export default function IntelligencePage() {
    return (
        <div className="max-w-6xl mx-auto space-y-12 py-10 px-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
                    <Brain className="w-4 h-4" /> Cognitive Matrix
                </div>
                <h1 className="text-5xl font-black tracking-tight text-white">Intelligence Hub.</h1>
                <p className="text-muted-foreground/60 text-lg max-w-2xl mx-auto">
                    Configure your high-frequency AI models and deploy custom research agents
                    across global equity markets.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard
                    icon={<Zap className="w-6 h-6 text-amber-400" />}
                    title="Real-time Predictions"
                    desc="Daily probability-weighted price trajectory modeling using deep LSTM neural networks."
                    status="Active"
                    button="Configure Weights"
                />
                <FeatureCard
                    icon={<Bot className="w-6 h-6 text-primary" />}
                    title="Custom Agents"
                    desc="Deploy autonomous research bots to monitor 10-Q filings and insider trades 24/7."
                    status="2 Deployed"
                    button="Manage Agents"
                />
                <FeatureCard
                    icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />}
                    title="Risk Synthesis"
                    desc="Cross-market correlation analysis to identify systemic volatility before it occurs."
                    status="Monitoring"
                    button="Risk Report"
                />
            </div>

            <MagicCard className="p-10 border-white/5 bg-gradient-to-br from-primary/10 via-transparent to-transparent">
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="w-32 h-32 rounded-3xl bg-primary/20 flex items-center justify-center flex-shrink-0 relative overflow-hidden group">
                        <Rocket className="w-12 h-12 text-primary group-hover:scale-125 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-primary/20 blur-2xl animate-pulse" />
                    </div>
                    <div className="space-y-4 flex-1">
                        <h2 className="text-2xl font-black text-white">Upgrade to Monexa Pro Max</h2>
                        <p className="text-muted-foreground/60 leading-relaxed text-sm">
                            Unlock multi-modal analysis (audio transcripts + image processing) and sub-second
                            latency for all institutional-grade AI models.
                        </p>
                        <Button className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20 font-bold uppercase tracking-widest text-xs gap-2">
                            Elevate Account <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </MagicCard>
        </div>
    );
}

function FeatureCard({ icon, title, desc, status, button }: { icon: any, title: string, desc: string, status: string, button: string }) {
    return (
        <MagicCard className="p-8 border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
                <div className="flex justify-between items-start">
                    <div className="p-3 rounded-2xl bg-white/5">
                        {icon}
                    </div>
                    <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[9px] font-black text-muted-foreground/60 uppercase tracking-widest">
                        {status}
                    </div>
                </div>
                <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
                    <p className="text-xs text-muted-foreground/40 leading-relaxed">{desc}</p>
                </div>
            </div>
            <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-[10px] font-bold uppercase tracking-widest py-6 rounded-xl">
                {button}
            </Button>
        </MagicCard>
    );
}
