import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { MagicCard } from "@/components/ui/magic-card";
import { Sparkles, Info, TrendingUp, Users, Briefcase, MapPin, Globe } from "lucide-react";

export default function LoadingStockReport() {
    return (
        <div className="selection:bg-primary/30 font-sans pb-24 animate-pulse">
            <main className="max-w-[1400px] mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                    {/* LEFT COL: Core Company Data (8 columns) */}
                    <div className="col-span-12 lg:col-span-8 space-y-8">

                        {/* 1. Identity Grid Skeleton */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                                    <div className="flex items-center gap-2 opacity-20">
                                        <div className="w-4 h-4 bg-white/20 rounded-full" />
                                        <div className="w-12 h-2 bg-white/20 rounded-full" />
                                    </div>
                                    <div className="w-20 h-4 bg-white/10 rounded-full" />
                                </div>
                            ))}
                        </div>

                        {/* 2. Business Description Skeleton */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 opacity-40">
                                <Info className="w-4 h-4 text-primary" />
                                <div className="w-24 h-3 bg-white/20 rounded-full uppercase tracking-widest" />
                            </div>
                            <MagicCard className="p-8 bg-white/[0.02] border-white/5 space-y-3">
                                <div className="h-4 bg-white/5 rounded-full w-full" />
                                <div className="h-4 bg-white/5 rounded-full w-[90%]" />
                                <div className="h-4 bg-white/5 rounded-full w-[95%]" />
                                <div className="h-4 bg-white/5 rounded-full w-[80%]" />
                            </MagicCard>
                        </div>

                        {/* 3. Financial Performance Chart Skeleton */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 opacity-40">
                                <TrendingUp className="w-4 h-4 text-emerald-400" />
                                <div className="w-32 h-3 bg-white/20 rounded-full uppercase tracking-widest" />
                            </div>
                            <MagicCard className="p-8 bg-white/[0.02] border-white/5 h-[300px] flex items-end gap-2 justify-between px-12">
                                {[...Array(12)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="w-full bg-white/5 rounded-t-lg"
                                        style={{ height: `${Math.random() * 60 + 20}%` }}
                                    />
                                ))}
                            </MagicCard>
                        </div>

                        {/* 4. Deep AI Intelligence Report Skeleton */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2 opacity-40">
                                <Sparkles className="w-4 h-4 text-primary" />
                                <div className="w-40 h-3 bg-white/20 rounded-full uppercase tracking-widest" />
                            </div>
                            <MagicCard className="p-10 bg-gradient-to-br from-primary/5 to-transparent border-white/10 shadow-2xl space-y-4">
                                <div className="h-6 bg-white/10 rounded-full w-[60%] mb-6" />
                                <div className="space-y-3">
                                    <div className="h-4 bg-white/5 rounded-full w-full" />
                                    <div className="h-4 bg-white/5 rounded-full w-[95%]" />
                                    <div className="h-4 bg-white/5 rounded-full w-[98%]" />
                                    <div className="h-4 bg-white/5 rounded-full w-[85%]" />
                                </div>
                                <div className="h-4 bg-white/5 rounded-full w-[40%] mt-8" />
                            </MagicCard>
                        </div>
                    </div>

                    {/* RIGHT COL: Market Action (4 columns) */}
                    <div className="col-span-12 lg:col-span-4 space-y-8">
                        {/* Price Action Skeleton */}
                        <div className="space-y-4">
                            <div className="w-24 h-3 bg-white/10 rounded-full uppercase tracking-widest opacity-40" />
                            <div className="h-[300px] bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden relative flex items-center justify-center">
                                <TrendingUp className="w-12 h-12 text-white/5 animate-pulse" />
                            </div>
                        </div>

                        {/* Sentiment Skeleton */}
                        <div className="space-y-4">
                            <div className="w-24 h-3 bg-white/10 rounded-full uppercase tracking-widest opacity-40" />
                            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div className="space-y-2">
                                        <div className="h-4 bg-white/10 rounded-full w-24" />
                                        <div className="h-3 bg-white/5 rounded-full w-16" />
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-white/10" />
                                </div>
                                <div className="h-4 bg-white/5 rounded-full w-full" />
                                <div className="h-4 bg-white/5 rounded-full w-[80%]" />
                            </div>
                        </div>

                        {/* News Feed Skeleton */}
                        <div className="space-y-4">
                            <div className="w-24 h-3 bg-white/10 rounded-full uppercase tracking-widest opacity-40" />
                            <div className="space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
                                        <div className="h-3 bg-white/10 rounded-full w-full" />
                                        <div className="h-3 bg-white/10 rounded-full w-[70%]" />
                                        <div className="flex justify-between mt-4">
                                            <div className="h-2 bg-white/5 rounded-full w-12" />
                                            <div className="h-2 bg-white/5 rounded-full w-12" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
