"use client";

import { useEffect, useRef } from "react";

export function TradingViewHeatmapWidget() {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        containerRef.current.innerHTML = "";

        const script = document.createElement("script");
        script.type = "text/javascript";
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-stock-heatmap.js";
        script.async = true;
        script.innerHTML = JSON.stringify({
            dataSource: "SPX500",
            blockSize: "market_cap_basic",
            blockColor: "change",
            grouping: "sector",
            locale: "en",
            symbolUrl: "",
            colorTheme: "dark",
            exchanges: [],
            hasTopBar: false,
            isDataSetEnabled: false,
            isZoomEnabled: true,
            hasSymbolTooltip: true,
            isMonoSize: false,
            width: "100%",
            height: "100%"
        });

        containerRef.current.appendChild(script);
    }, []);

    return (
        <div className="tradingview-widget-container w-full rounded-2xl overflow-hidden bg-black border border-white/10">
            <div ref={containerRef} className="w-full h-[560px]" />
        </div>
    );
}

