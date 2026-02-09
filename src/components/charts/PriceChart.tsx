"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    createChart,
    ColorType,
    IChartApi,
    ISeriesApi,
    CandlestickData,
    HistogramData,
    CrosshairMode,
    CandlestickSeries,
    HistogramSeries,
    LineSeries,
    MouseEventParams,
    Time,
    UTCTimestamp,
} from "lightweight-charts";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

type PriceChartProps = {
    data: Array<{
        date: string;
        open: number;
        high: number;
        low: number;
        close: number;
        volume: number;
    }>;
    isPositive: boolean;
    currentPeriod?: string;
};

type DrawMode = "none" | "horizontal" | "trend";

type HorizontalLineModel = {
    id: string;
    price: number;
    line: ReturnType<ISeriesApi<"Candlestick">["createPriceLine"]>;
};

type TrendLineModel = {
    id: string;
    a: { time: number; price: number };
    b: { time: number; price: number };
    series: ISeriesApi<"Line">;
};

type HitResult = {
    type: "horizontal" | "trend-body" | "trend-a" | "trend-b";
    id: string;
    distance: number;
};

type DragState =
    | {
        type: "horizontal";
        id: string;
    }
    | {
        type: "trend";
        id: string;
        startTime: number;
        startPrice: number;
        baseA: { time: number; price: number };
        baseB: { time: number; price: number };
    }
    | {
        type: "trend-endpoint";
        id: string;
        endpoint: "a" | "b";
    };

function normalizeTime(t: unknown): number | null {
    if (typeof t === "number" && Number.isFinite(t)) return t;
    if (t && typeof t === "object" && "year" in t && "month" in t && "day" in t) {
        const day = t as { year: number; month: number; day: number };
        const dt = new Date(day.year, day.month - 1, day.day);
        return Math.floor(dt.getTime() / 1000);
    }
    return null;
}

export function PriceChart({ data, isPositive, currentPeriod = "1m" }: PriceChartProps) {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
    const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);

    const horizontalLinesRef = useRef<HorizontalLineModel[]>([]);
    const trendLinesRef = useRef<TrendLineModel[]>([]);
    const pendingTrendPointRef = useRef<{ time: number; price: number } | null>(null);
    const idCounterRef = useRef(1);
    const drawModeRef = useRef<DrawMode>("none");
    const selectedLineIdRef = useRef<string | null>(null);
    const dragStateRef = useRef<DragState | null>(null);

    const [drawMode, setDrawMode] = useState<DrawMode>("none");
    const [selectedLineId, setSelectedLineId] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const periods = useMemo(
        () => [
            { label: "1D", value: "1d" },
            { label: "1W", value: "1w" },
            { label: "1M", value: "1m" },
            { label: "1Y", value: "1y" },
            { label: "ALL", value: "all" },
        ],
        []
    );

    const handlePeriodChange = (period: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("period", period);
        router.push(`${pathname}?${params.toString()}`);
    };

    const getChartPointFromMouse = useCallback((clientX: number, clientY: number) => {
        const chart = chartRef.current;
        const candle = candleSeriesRef.current;
        const container = chartContainerRef.current;
        if (!chart || !candle || !container) return null;

        const rect = container.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const time = normalizeTime(chart.timeScale().coordinateToTime(x));
        const price = candle.coordinateToPrice(y);
        if (!price || !Number.isFinite(price)) return null;
        return { x, y, time, price };
    }, []);

    const updateTrendSeries = useCallback((trend: TrendLineModel) => {
        const chart = chartRef.current;
        if (!chart) return;

        const range = chart.timeScale().getVisibleRange();
        if (!range) return;
        const from = normalizeTime(range.from);
        const to = normalizeTime(range.to);
        if (from === null || to === null) return;
        if (trend.a.time === trend.b.time) return;

        const m = (trend.b.price - trend.a.price) / (trend.b.time - trend.a.time);
        const yFrom = trend.a.price + m * (from - trend.a.time);
        const yTo = trend.a.price + m * (to - trend.a.time);
        const points = from <= to
            ? [{ time: from as UTCTimestamp, value: yFrom }, { time: to as UTCTimestamp, value: yTo }]
            : [{ time: to as UTCTimestamp, value: yTo }, { time: from as UTCTimestamp, value: yFrom }];
        trend.series.setData(points);
    }, []);

    const refreshSelectionStyles = useCallback(() => {
        const selected = selectedLineIdRef.current;

        for (const h of horizontalLinesRef.current) {
            const isSelected = selected === h.id;
            h.line.applyOptions({
                color: isSelected ? "rgba(245, 158, 11, 0.95)" : "rgba(59, 130, 246, 0.7)",
                lineWidth: isSelected ? 2 : 1,
            });
        }

        for (const t of trendLinesRef.current) {
            const isSelected = selected === t.id;
            t.series.applyOptions({
                color: isSelected ? "rgba(245, 158, 11, 0.95)" : "rgba(59,130,246,0.8)",
                lineWidth: isSelected ? 3 : 2,
            });
        }
    }, []);

    const findHitLine = useCallback((x: number, y: number, onlyId?: string): HitResult | null => {
        const chart = chartRef.current;
        const candle = candleSeriesRef.current;
        if (!chart || !candle) return null;

        const thresholdPx = 9;
        const endpointThresholdPx = 14;
        const hits: HitResult[] = [];

        for (const h of horizontalLinesRef.current) {
            if (onlyId && h.id !== onlyId) continue;
            const yLine = candle.priceToCoordinate(h.price);
            if (yLine === null) continue;
            const distance = Math.abs(y - yLine);
            if (distance <= thresholdPx) hits.push({ type: "horizontal", id: h.id, distance });
        }

        const timeAtX = normalizeTime(chart.timeScale().coordinateToTime(x));
        if (timeAtX !== null) {
            for (const t of trendLinesRef.current) {
                if (onlyId && t.id !== onlyId) continue;
                if (t.a.time === t.b.time) continue;

                const ax = chart.timeScale().timeToCoordinate(t.a.time as UTCTimestamp);
                const ay = candle.priceToCoordinate(t.a.price);
                if (ax !== null && ay !== null) {
                    const dA = Math.hypot(x - ax, y - ay);
                    if (dA <= endpointThresholdPx) hits.push({ type: "trend-a", id: t.id, distance: dA });
                }

                const bx = chart.timeScale().timeToCoordinate(t.b.time as UTCTimestamp);
                const by = candle.priceToCoordinate(t.b.price);
                if (bx !== null && by !== null) {
                    const dB = Math.hypot(x - bx, y - by);
                    if (dB <= endpointThresholdPx) hits.push({ type: "trend-b", id: t.id, distance: dB });
                }

                const slope = (t.b.price - t.a.price) / (t.b.time - t.a.time);
                const linePrice = t.a.price + slope * (timeAtX - t.a.time);
                const yLine = candle.priceToCoordinate(linePrice);
                if (yLine === null) continue;
                const distance = Math.abs(y - yLine);
                if (distance <= thresholdPx) hits.push({ type: "trend-body", id: t.id, distance });
            }
        }

        if (hits.length === 0) return null;
        hits.sort((a, b) => a.distance - b.distance);
        return hits[0];
    }, []);

    const removeLineById = useCallback((id: string) => {
        const chart = chartRef.current;
        const candle = candleSeriesRef.current;
        if (!chart || !candle) return;

        const hIdx = horizontalLinesRef.current.findIndex((x) => x.id === id);
        if (hIdx >= 0) {
            candle.removePriceLine(horizontalLinesRef.current[hIdx].line);
            horizontalLinesRef.current.splice(hIdx, 1);
            return;
        }

        const tIdx = trendLinesRef.current.findIndex((x) => x.id === id);
        if (tIdx >= 0) {
            chart.removeSeries(trendLinesRef.current[tIdx].series);
            trendLinesRef.current.splice(tIdx, 1);
        }
    }, []);

    const createHorizontalLine = useCallback((price: number) => {
        const candle = candleSeriesRef.current;
        if (!candle) return;
        const id = `line-${idCounterRef.current++}`;
        const line = candle.createPriceLine({
            price,
            color: "rgba(59, 130, 246, 0.7)",
            lineWidth: 1,
            lineStyle: 2,
            axisLabelVisible: true,
            title: "Line",
        });
        horizontalLinesRef.current.push({ id, price, line });
        setSelectedLineId(id);
    }, []);

    const createTrendLine = useCallback((a: { time: number; price: number }, b: { time: number; price: number }) => {
        const chart = chartRef.current;
        if (!chart || a.time === b.time) return;
        const id = `trend-${idCounterRef.current++}`;
        const series = chart.addSeries(LineSeries, {
            color: "rgba(59,130,246,0.8)",
            lineWidth: 2,
        });
        const model: TrendLineModel = { id, a, b, series };
        trendLinesRef.current.push(model);
        updateTrendSeries(model);
        setSelectedLineId(id);
    }, [updateTrendSeries]);

    useEffect(() => {
        if (!chartContainerRef.current) return;

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: "transparent" },
                textColor: "rgba(255, 255, 255, 0.5)",
                fontSize: 10,
                fontFamily: "inherit",
            },
            grid: {
                vertLines: { color: "rgba(255, 255, 255, 0.05)" },
                horzLines: { color: "rgba(255, 255, 255, 0.05)" },
            },
            crosshair: {
                mode: CrosshairMode.Normal,
                vertLine: { width: 1, color: "rgba(124, 58, 237, 0.5)", style: 2 },
                horzLine: { width: 1, color: "rgba(124, 58, 237, 0.5)", style: 2 },
            },
            rightPriceScale: {
                borderVisible: false,
                scaleMargins: { top: 0.1, bottom: 0.2 },
            },
            timeScale: {
                borderVisible: false,
                timeVisible: true,
                secondsVisible: false,
            },
            handleScroll: true,
            handleScale: true,
        });

        const candleSeries = chart.addSeries(CandlestickSeries, {
            upColor: "#10b981",
            downColor: "#f43f5e",
            borderVisible: false,
            wickUpColor: "#10b981",
            wickDownColor: "#f43f5e",
        });

        const volumeSeries = chart.addSeries(HistogramSeries, {
            color: isPositive ? "rgba(16, 185, 129, 0.2)" : "rgba(244, 63, 94, 0.2)",
            priceFormat: { type: "volume" },
            priceScaleId: "",
        });
        volumeSeries.priceScale().applyOptions({
            scaleMargins: { top: 0.8, bottom: 0 },
        });

        chartRef.current = chart;
        candleSeriesRef.current = candleSeries;
        volumeSeriesRef.current = volumeSeries;

        const handleResize = () => {
            if (!chartContainerRef.current) return;
            chart.applyOptions({
                width: chartContainerRef.current.clientWidth,
                height: chartContainerRef.current.clientHeight,
            });
        };

        const handleChartClick = (param: MouseEventParams<Time>) => {
            if (!param?.point) return;
            const x = param.point.x;
            const y = param.point.y;
            const seriesPrice = param.seriesData.get(candleSeries) as CandlestickData | undefined;
            const price = typeof seriesPrice?.close === "number" ? seriesPrice.close : (typeof param.price === "number" ? param.price : null);
            const time = normalizeTime(param.time);
            if (!price || !Number.isFinite(price)) return;

            if (drawModeRef.current === "horizontal") {
                createHorizontalLine(price);
                return;
            }

            if (drawModeRef.current === "trend") {
                if (time === null) return;
                const point = { time, price };
                if (!pendingTrendPointRef.current) {
                    pendingTrendPointRef.current = point;
                    return;
                }
                const start = pendingTrendPointRef.current;
                pendingTrendPointRef.current = null;
                createTrendLine(start, point);
                return;
            }

            const hit = findHitLine(x, y);
            setSelectedLineId(hit ? hit.id : null);
        };

        const handleRangeChange = () => {
            for (const trend of trendLinesRef.current) updateTrendSeries(trend);
        };

        chart.subscribeClick(handleChartClick);
        chart.timeScale().subscribeVisibleTimeRangeChange(handleRangeChange);
        window.addEventListener("resize", handleResize);
        handleResize();

        return () => {
            chart.unsubscribeClick(handleChartClick);
            chart.timeScale().unsubscribeVisibleTimeRangeChange(handleRangeChange);
            window.removeEventListener("resize", handleResize);
            chart.remove();
        };
    }, [createHorizontalLine, createTrendLine, findHitLine, isPositive, updateTrendSeries]);

    useEffect(() => {
        if (!candleSeriesRef.current || !volumeSeriesRef.current || !data) return;

        const candleData: CandlestickData[] = [];
        const volumeData: HistogramData[] = [];

        data.forEach((item) => {
            const dateObj = new Date(item.date);
            const time = Math.floor(dateObj.getTime() / 1000);
            if (isNaN(time)) return;

            if (
                Number.isFinite(item.open) &&
                Number.isFinite(item.high) &&
                Number.isFinite(item.low) &&
                Number.isFinite(item.close)
            ) {
                candleData.push({
                    time: time as UTCTimestamp,
                    open: item.open,
                    high: item.high,
                    low: item.low,
                    close: item.close,
                });
                volumeData.push({
                    time: time as UTCTimestamp,
                    value: Number.isFinite(item.volume) ? item.volume : 0,
                    color: item.close >= item.open ? "rgba(16, 185, 129, 0.3)" : "rgba(244, 63, 94, 0.3)",
                });
            }
        });

        candleData.sort((a, b) => (a.time as number) - (b.time as number));
        volumeData.sort((a, b) => (a.time as number) - (b.time as number));

        const uniqueCandleData = candleData.filter((v, i, a) => i === 0 || v.time !== a[i - 1].time);
        const uniqueVolumeData = volumeData.filter((v, i, a) => i === 0 || v.time !== a[i - 1].time);

        if (uniqueCandleData.length > 0 && uniqueVolumeData.length > 0) {
            candleSeriesRef.current.setData(uniqueCandleData);
            volumeSeriesRef.current.setData(uniqueVolumeData);
            chartRef.current?.timeScale().fitContent();
            for (const trend of trendLinesRef.current) updateTrendSeries(trend);
        }
    }, [data, updateTrendSeries]);

    useEffect(() => {
        drawModeRef.current = drawMode;
        if (drawMode !== "trend") pendingTrendPointRef.current = null;
    }, [drawMode]);

    useEffect(() => {
        selectedLineIdRef.current = selectedLineId;
        refreshSelectionStyles();
    }, [refreshSelectionStyles, selectedLineId]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.key === "Delete" || e.key === "Backspace") && selectedLineIdRef.current) {
                removeLineById(selectedLineIdRef.current);
                setSelectedLineId(null);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [removeLineById]);

    const startDragIfHit = (clientX: number, clientY: number) => {
        const point = getChartPointFromMouse(clientX, clientY);
        if (!point) return;

        const hit = findHitLine(point.x, point.y, selectedLineIdRef.current || undefined) ?? findHitLine(point.x, point.y);
        if (!hit) {
            setSelectedLineId(null);
            return;
        }

        setSelectedLineId(hit.id);

        if (hit.type === "horizontal") {
            dragStateRef.current = { type: "horizontal", id: hit.id };
            return;
        }

        const trend = trendLinesRef.current.find((x) => x.id === hit.id);
        if (!trend) return;

        if (hit.type === "trend-a") {
            dragStateRef.current = { type: "trend-endpoint", id: hit.id, endpoint: "a" };
            return;
        }

        if (hit.type === "trend-b") {
            dragStateRef.current = { type: "trend-endpoint", id: hit.id, endpoint: "b" };
            return;
        }

        if (point.time === null) return;
        dragStateRef.current = {
            type: "trend",
            id: hit.id,
            startTime: point.time,
            startPrice: point.price,
            baseA: { ...trend.a },
            baseB: { ...trend.b },
        };
    };

    const onContainerMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (drawModeRef.current !== "none") return;
        startDragIfHit(e.clientX, e.clientY);
        if (dragStateRef.current) setIsDragging(true);
    };

    const onContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const drag = dragStateRef.current;
        if (!drag) return;
        const point = getChartPointFromMouse(e.clientX, e.clientY);
        if (!point) return;

        if (drag.type === "horizontal") {
            const h = horizontalLinesRef.current.find((x) => x.id === drag.id);
            if (!h) return;
            h.price = point.price;
            h.line.applyOptions({ price: h.price });
            return;
        }

        if (point.time === null) return;
        const trend = trendLinesRef.current.find((x) => x.id === drag.id);
        if (!trend) return;

        if (drag.type === "trend-endpoint") {
            if (point.time === null) return;
            if (drag.endpoint === "a") {
                trend.a = { time: point.time, price: point.price };
            } else {
                trend.b = { time: point.time, price: point.price };
            }
            updateTrendSeries(trend);
            return;
        }

        const dt = point.time - drag.startTime;
        const dp = point.price - drag.startPrice;
        trend.a = { time: drag.baseA.time + dt, price: drag.baseA.price + dp };
        trend.b = { time: drag.baseB.time + dt, price: drag.baseB.price + dp };
        updateTrendSeries(trend);
    };

    const stopDrag = () => {
        dragStateRef.current = null;
        setIsDragging(false);
    };

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/5 rounded-xl w-fit self-end mr-4">
                {periods.map((p) => (
                    <button
                        key={p.value}
                        onClick={() => handlePeriodChange(p.value)}
                        className={cn(
                            "px-3 py-1 text-[10px] font-bold rounded-lg transition-all",
                            currentPeriod === p.value
                                ? "bg-primary text-white shadow-[0_0_15px_rgba(var(--primary),0.3)]"
                                : "text-muted-foreground hover:text-white hover:bg-white/5"
                        )}
                    >
                        {p.label}
                    </button>
                ))}
                <button
                    onClick={() => setDrawMode((v) => (v === "horizontal" ? "none" : "horizontal"))}
                    className={cn(
                        "px-3 py-1 text-[10px] font-bold rounded-lg transition-all",
                        drawMode === "horizontal"
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                            : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}
                >
                    Draw Line
                </button>
                <button
                    onClick={() => setDrawMode((v) => (v === "trend" ? "none" : "trend"))}
                    className={cn(
                        "px-3 py-1 text-[10px] font-bold rounded-lg transition-all",
                        drawMode === "trend"
                            ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                            : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}
                >
                    Trend Line
                </button>
                <button
                    onClick={() => {
                        if (!selectedLineId) return;
                        removeLineById(selectedLineId);
                        setSelectedLineId(null);
                    }}
                    className="px-3 py-1 text-[10px] font-bold rounded-lg transition-all text-muted-foreground hover:text-white hover:bg-white/5"
                >
                    Delete Selected
                </button>
                <button
                    onClick={() => {
                        const candle = candleSeriesRef.current;
                        const chart = chartRef.current;
                        if (!candle || !chart) return;

                        for (const h of horizontalLinesRef.current) candle.removePriceLine(h.line);
                        for (const t of trendLinesRef.current) chart.removeSeries(t.series);
                        horizontalLinesRef.current = [];
                        trendLinesRef.current = [];
                        pendingTrendPointRef.current = null;
                        setSelectedLineId(null);
                    }}
                    className="px-3 py-1 text-[10px] font-bold rounded-lg transition-all text-muted-foreground hover:text-white hover:bg-white/5"
                >
                    Clear
                </button>
            </div>

            <div
                className="flex-1 w-full min-h-0 relative z-10"
                style={{
                    cursor: drawMode !== "none"
                        ? "crosshair"
                        : (isDragging ? "grabbing" : (selectedLineId ? "grab" : "default")),
                }}
                onMouseDown={onContainerMouseDown}
                onMouseMove={onContainerMouseMove}
                onMouseUp={stopDrag}
                onMouseLeave={stopDrag}
            >
                <div ref={chartContainerRef} className="absolute inset-0" />
            </div>

            <div className="absolute bottom-4 left-8 pointer-events-none opacity-20">
                <div className="text-[10px] font-black tracking-widest uppercase text-muted-foreground">
                    TradingView Lightweight Charts v5
                </div>
            </div>
        </div>
    );
}
