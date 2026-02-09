"use client";

import { Eye, TrendingUp, TrendingDown, ArrowRight, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magic-card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface WatchlistStock {
    ticker: string;
    name: string;
    price: number;
    currency?: string;
    perf1d: number;
    perf1w: number;
    perf1m: number;
    positive: boolean;
}

function getCurrencySymbol(currency?: string): string {
    const symbols: Record<string, string> = {
        "USD": "$",
        "TRY": "₺",
        "EUR": "€",
        "GBP": "£",
        "JPY": "¥",
        "CNY": "¥",
        "INR": "₹"
    };
    return symbols[currency || "USD"] || "$";
}

export default function WatchlistPage() {
    const [stocks, setStocks] = useState<WatchlistStock[]>([]);
    const [loading, setLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [newTicker, setNewTicker] = useState("");
    const [adding, setAdding] = useState(false);
    const router = useRouter();

    const fetchWatchlist = async () => {
        try {
            const res = await fetch("/api/watchlist");
            if (res.ok) {
                const data = await res.json();
                setStocks(data);
            }
        } catch (err) {
            console.error("Failed to fetch watchlist");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWatchlist();
    }, []);

    const handleRemove = async (ticker: string) => {
        try {
            const res = await fetch("/api/watchlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ticker })
            });

            if (res.ok) {
                // Refresh the list
                fetchWatchlist();
            }
        } catch (err) {
            console.error("Failed to remove from watchlist");
        }
    };

    const handleAddTicker = async () => {
        if (!newTicker.trim() || adding) return;

        setAdding(true);
        try {
            const res = await fetch("/api/watchlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ticker: newTicker.toUpperCase() })
            });

            if (res.ok) {
                setNewTicker("");
                setDialogOpen(false);
                fetchWatchlist();
            }
        } catch (err) {
            console.error("Failed to add ticker");
        } finally {
            setAdding(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-10 py-10 px-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
                        <Eye className="w-3 h-3" /> Personal Watchlist
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-white">Your Selections.</h1>
                    <p className="text-muted-foreground/60 text-sm max-w-lg">
                        Monitor the performance of instruments you're closely tracking for potential research execution.
                    </p>
                </div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl h-12 px-6 font-bold uppercase tracking-widest text-xs gap-2">
                            <Plus className="w-4 h-4" /> Add Ticker
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black/90 backdrop-blur-2xl border-white/10 text-white">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-black">Add to Watchlist</DialogTitle>
                            <DialogDescription className="text-muted-foreground text-sm">
                                Enter a ticker symbol to add it to your watchlist.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 mt-4">
                            <Input
                                placeholder="e.g., AAPL, TSLA, NVDA"
                                value={newTicker}
                                onChange={(e) => setNewTicker(e.target.value.toUpperCase())}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddTicker()}
                                className="bg-white/5 border-white/10 h-12 text-lg font-bold"
                            />
                            <Button
                                onClick={handleAddTicker}
                                disabled={!newTicker.trim() || adding}
                                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest"
                            >
                                {adding ? "Adding..." : "Add to Watchlist"}
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {loading ? (
                <div className="text-center py-20">
                    <p className="text-muted-foreground/40 font-bold uppercase tracking-widest text-xs">Loading...</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {stocks.map((stock) => (
                        <MagicCard key={stock.ticker} className="p-0 border-white/5 bg-white/[0.01] overflow-hidden group">
                            <div className="flex items-center justify-between p-6">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-xl text-white group-hover:bg-primary/20 group-hover:border-primary/40 transition-all">
                                        {stock.ticker[0]}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black text-white leading-none">{stock.ticker}</h3>
                                        <p className="text-xs font-bold text-muted-foreground/40 uppercase tracking-widest mt-1">{stock.name}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-12">
                                    <div className="text-right">
                                        <div className="text-lg font-black text-white">{getCurrencySymbol(stock.currency)}{stock.price.toFixed(2)}</div>
                                        <div className={`flex items-center justify-end gap-1 text-[10px] font-bold ${stock.positive ? "text-emerald-400" : "text-rose-400"}`}>
                                            {stock.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                            {stock.positive ? "+" : ""}{stock.perf1d.toFixed(2)}%
                                        </div>
                                    </div>

                                    {/* Performance Bars */}
                                    <div className="hidden lg:flex flex-col gap-1 min-w-[120px]">
                                        <PerformanceBar label="1D" value={stock.perf1d} />
                                        <PerformanceBar label="1W" value={stock.perf1w} />
                                        <PerformanceBar label="1M" value={stock.perf1m} />
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Link href={`/report/${stock.ticker}`}>
                                            <Button variant="ghost" className="h-10 w-10 p-0 rounded-xl hover:bg-primary/20 hover:text-primary border border-transparent hover:border-primary/20 transition-all">
                                                <ArrowRight className="w-4 h-4" />
                                            </Button>
                                        </Link>
                                        <Button
                                            onClick={() => handleRemove(stock.ticker)}
                                            variant="ghost"
                                            className="h-10 w-10 p-0 rounded-xl hover:bg-rose-500/10 hover:text-rose-400 border border-transparent hover:border-rose-500/20 transition-all"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </MagicCard>
                    ))}

                    {stocks.length === 0 && (
                        <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-3xl">
                            <p className="text-muted-foreground/40 font-bold uppercase tracking-widest text-xs">Your watchlist is empty.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

function PerformanceBar({ label, value }: { label: string; value: number }) {
    const isPositive = value >= 0;
    const absValue = Math.abs(value);
    const width = Math.min(absValue * 10, 100); // Scale for visual

    return (
        <div className="flex items-center gap-2">
            <span className="text-[9px] font-bold text-muted-foreground/40 w-6">{label}</span>
            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all ${isPositive ? "bg-emerald-400" : "bg-rose-400"}`}
                    style={{ width: `${width}%` }}
                />
            </div>
            <span className={`text-[9px] font-bold w-12 text-right ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                {isPositive ? "+" : ""}{value.toFixed(1)}%
            </span>
        </div>
    );
}
