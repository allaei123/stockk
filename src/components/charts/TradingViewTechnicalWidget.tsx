"use client";

import { useEffect, useMemo, useRef } from "react";

function toTradingViewSymbol(ticker: string) {
    const clean = (ticker || "").toUpperCase().trim();
    if (!clean) return "NASDAQ:AAPL";

    if (clean.endsWith(".IS")) {
        return `BIST:${clean.replace(".IS", "")}`;
    }
    if (clean.endsWith(".L")) {
        return `LSE:${clean.replace(".L", "")}`;
    }
    if (clean.endsWith(".TO")) {
        return `TSX:${clean.replace(".TO", "")}`;
    }

    // Works for most US tickers.
    return `NASDAQ:${clean}`;
}

export function TradingViewTechnicalWidget({ ticker }: { ticker: string }) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const tvSymbol = useMemo(() => toTradingViewSymbol(ticker), [ticker]);

    useEffect(() => {
        if (!containerRef.current) return;

        containerRef.current.innerHTML = "";
        const script = document.createElement("script");
        script.type = "text/javascript";
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
        script.async = true;
        script.innerHTML = JSON.stringify({
            interval: "1D",
            width: "100%",
            isTransparent: false,
            height: 420,
            symbol: tvSymbol,
            showIntervalTabs: true,
            locale: "en",
            colorTheme: "dark",
            theme: "dark",
        });

        containerRef.current.appendChild(script);
    }, [tvSymbol]);

    return (
        <div className="tradingview-widget-container w-full rounded-xl overflow-hidden bg-black">
            <div ref={containerRef} className="w-full min-h-[420px]" />
        </div>
    );
}
