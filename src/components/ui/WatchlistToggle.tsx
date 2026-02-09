"use client";

import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WatchlistToggleProps {
    ticker: string;
}

export function WatchlistToggle({ ticker }: WatchlistToggleProps) {
    const [isActive, setIsActive] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Initial check (could be optimized with a pre-fetched list, but for now we'll check on mount)
    useEffect(() => {
        async function checkStatus() {
            try {
                const cacheRaw = localStorage.getItem("watchlist_cache");
                if (cacheRaw) {
                    const parsed = JSON.parse(cacheRaw);
                    const ageMs = Date.now() - Number(parsed?.ts || 0);
                    if (ageMs < 5 * 60 * 1000 && Array.isArray(parsed?.tickers)) {
                        setIsActive(parsed.tickers.includes(ticker.toUpperCase()));
                        return;
                    }
                }

                const res = await fetch("/api/watchlist");
                if (res.ok) {
                    const list: Array<{ ticker: string }> = await res.json();
                    const tickers = list.map((item) => String(item.ticker).toUpperCase());
                    localStorage.setItem("watchlist_cache", JSON.stringify({ ts: Date.now(), tickers }));
                    setIsActive(tickers.includes(ticker.toUpperCase()));
                }
            } catch {
                console.error("Failed to check watchlist status");
            }
        }
        checkStatus();
    }, [ticker]);

    const handleToggle = async () => {
        if (isLoading) return;
        setIsLoading(true);

        try {
            const res = await fetch("/api/watchlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ticker })
            });

            if (res.ok) {
                const data: { status?: string } = await res.json();
                const nextActive = data.status === "added";
                setIsActive(nextActive);
                const cacheRaw = localStorage.getItem("watchlist_cache");
                if (cacheRaw) {
                    const parsed = JSON.parse(cacheRaw);
                    const tickers = Array.isArray(parsed?.tickers) ? parsed.tickers : [];
                    const upper = ticker.toUpperCase();
                    const nextTickers = nextActive
                        ? Array.from(new Set([...tickers, upper]))
                        : tickers.filter((t: string) => t !== upper);
                    localStorage.setItem("watchlist_cache", JSON.stringify({ ts: Date.now(), tickers: nextTickers }));
                }
            }
        } catch {
            console.error("Failed to toggle watchlist");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button
            onClick={handleToggle}
            variant="ghost"
            size="sm"
            className={cn(
                "h-10 w-10 p-0 rounded-xl transition-all duration-300",
                isActive
                    ? "bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border-amber-500/20"
                    : "bg-white/5 text-muted-foreground/40 hover:bg-white/10 border-white/5"
            )}
        >
            <Star
                className={cn(
                    "w-5 h-5 transition-transform duration-300",
                    isActive ? "fill-current scale-110" : "scale-100",
                    isLoading && "animate-pulse"
                )}
            />
        </Button>
    );
}
