"use client";

import { useEffect, useMemo, useRef } from "react";

function toTradingViewSymbol(ticker: string) {
    const clean = (ticker || "").toUpperCase().trim();
    if (!clean) return "NASDAQ:AAPL";

    if (clean.endsWith(".IS")) return `BIST:${clean.replace(".IS", "")}`;
    if (clean.endsWith(".L")) return `LSE:${clean.replace(".L", "")}`;
    if (clean.endsWith(".TO")) return `TSX:${clean.replace(".TO", "")}`;

    return `NASDAQ:${clean}`;
}

export function TradingViewFinancialsWidget({ ticker }: { ticker: string }) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const tvSymbol = useMemo(() => toTradingViewSymbol(ticker), [ticker]);

    useEffect(() => {
        if (!containerRef.current) return;

        containerRef.current.innerHTML = "";

        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-financials.js";
        script.type = "text/javascript";
        script.async = true;
        script.innerHTML = JSON.stringify({
            symbol: tvSymbol,
            colorTheme: "dark",
            displayMode: "regular",
            isTransparent: false,
            locale: "en",
            width: "100%",
            height: 550
        });

        containerRef.current.appendChild(script);
    }, [tvSymbol]);

    return (
        <div className="tradingview-widget-container w-full rounded-xl overflow-hidden bg-black">
            <div ref={containerRef} className="w-full min-h-[550px]" />
        </div>
    );
}

