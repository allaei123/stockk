"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, Plus, Trash2, Power, AlertTriangle } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AlertType = "PRICE_ABOVE" | "PRICE_BELOW" | "PERCENT_CHANGE_UP" | "PERCENT_CHANGE_DOWN";
type AlertWindow = "1d" | "1w" | "1m";

interface AlertItem {
    id: string;
    ticker: string;
    alertType: AlertType;
    createdAt: string;
    payload: {
        type: AlertType;
        targetPrice?: number;
        percentChange?: number;
        window?: AlertWindow;
        cooldownMinutes?: number;
        note?: string;
        active?: boolean;
    };
    market: {
        currentPrice: number;
        pct1d: number;
        pct1w: number;
        pct1m: number;
        currency: string;
    };
    triggeredNow: boolean;
}

function labelForType(type: AlertType) {
    switch (type) {
        case "PRICE_ABOVE":
            return "Price Above";
        case "PRICE_BELOW":
            return "Price Below";
        case "PERCENT_CHANGE_UP":
            return "Percent Move Up";
        case "PERCENT_CHANGE_DOWN":
            return "Percent Move Down";
        default:
            return type;
    }
}

export function StockAlertsPanel({ ticker, autoFetch = true }: { ticker?: string; autoFetch?: boolean }) {
    const [alerts, setAlerts] = useState<AlertItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [type, setType] = useState<AlertType>("PRICE_ABOVE");
    const [window, setWindow] = useState<AlertWindow>("1d");
    const [targetValue, setTargetValue] = useState("");
    const [cooldownMinutes, setCooldownMinutes] = useState("0");
    const [note, setNote] = useState("");
    const [tickerInput, setTickerInput] = useState(ticker || "");
    const [isReady, setIsReady] = useState(autoFetch);

    const effectiveTicker = useMemo(() => (ticker ? ticker.toUpperCase() : tickerInput.toUpperCase()), [ticker, tickerInput]);
    const isPercentType = type === "PERCENT_CHANGE_UP" || type === "PERCENT_CHANGE_DOWN";

    const fetchAlerts = async () => {
        setLoading(true);
        try {
            const qs = effectiveTicker ? `?ticker=${encodeURIComponent(effectiveTicker)}` : "";
            const res = await fetch(`/api/alerts${qs}`, { cache: "no-store" });
            if (res.ok) {
                const data = await res.json();
                setAlerts(Array.isArray(data) ? data : []);
            }
        } catch {
            console.error("Failed to fetch alerts");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!isReady) return;
        fetchAlerts();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [effectiveTicker, isReady]);

    const createAlert = async () => {
        if (!effectiveTicker || !targetValue || saving) return;
        setSaving(true);
        try {
            const body: Record<string, unknown> = {
                ticker: effectiveTicker,
                type,
                cooldownMinutes: Number(cooldownMinutes || 0),
                note: note.trim(),
                window,
            };

            if (isPercentType) {
                body.percentChange = Number(targetValue);
            } else {
                body.targetPrice = Number(targetValue);
            }

            const res = await fetch("/api/alerts", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (res.ok) {
                setTargetValue("");
                setNote("");
                fetchAlerts();
            }
        } catch {
            console.error("Failed to create alert");
        } finally {
            setSaving(false);
        }
    };

    const toggleAlert = async (id: string, nextActive: boolean) => {
        try {
            const res = await fetch("/api/alerts", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, active: nextActive }),
            });
            if (res.ok) fetchAlerts();
        } catch {
            console.error("Failed to update alert");
        }
    };

    const removeAlert = async (id: string) => {
        try {
            const res = await fetch(`/api/alerts?id=${encodeURIComponent(id)}`, { method: "DELETE" });
            if (res.ok) fetchAlerts();
        } catch {
            console.error("Failed to delete alert");
        }
    };


    const optionStyle = { backgroundColor: "#0b0b0b", color: "#e5e7eb" } as const;

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[9px] font-bold uppercase tracking-widest">
                    <Bell className="w-3 h-3" /> Advanced Alerts
                </div>
                <div className="flex items-center gap-2">
                    {!ticker && (
                        <Input
                            value={tickerInput}
                            onChange={(e) => setTickerInput(e.target.value.toUpperCase())}
                            placeholder="Ticker"
                            className="w-24 h-8 bg-white/5 border-white/10 text-[11px] font-bold"
                        />
                    )}
                </div>
            </div>

            <MagicCard className="p-3 border-white/10 bg-white/[0.02]">
                {!isReady ? (
                    <div className="flex items-center justify-between gap-3">
                        <div className="text-[11px] text-muted-foreground">
                            Alerts are loaded on demand to reduce background requests.
                        </div>
                        <Button
                            onClick={() => setIsReady(true)}
                            className="h-8 bg-primary hover:bg-primary/90 text-white text-[11px] font-bold uppercase tracking-wide px-3"
                        >
                            Load Alerts
                        </Button>
                    </div>
                ) : (
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-2">
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value as AlertType)}
                        className="h-9 rounded-md bg-[#0b0b0b] border border-white/10 px-2 text-[11px] font-semibold text-white min-w-0"
                        style={{ colorScheme: "dark" }}
                    >
                        <option style={optionStyle} value="PRICE_ABOVE">Price Above</option>
                        <option style={optionStyle} value="PRICE_BELOW">Price Below</option>
                        <option style={optionStyle} value="PERCENT_CHANGE_UP">Percent Move Up</option>
                        <option style={optionStyle} value="PERCENT_CHANGE_DOWN">Percent Move Down</option>
                    </select>

                    <Input
                        value={targetValue}
                        onChange={(e) => setTargetValue(e.target.value)}
                        placeholder={isPercentType ? "Threshold % (e.g. 3)" : "Target price (e.g. 150)"}
                        className="h-9 bg-white/5 border-white/10 text-[11px] font-semibold"
                    />

                    <select
                        value={window}
                        onChange={(e) => setWindow(e.target.value as AlertWindow)}
                        className="h-9 rounded-md bg-[#0b0b0b] border border-white/10 px-2 text-[11px] font-semibold text-white min-w-0"
                        style={{ colorScheme: "dark" }}
                        disabled={!isPercentType}
                    >
                        <option style={optionStyle} value="1d">1 Day</option>
                        <option style={optionStyle} value="1w">1 Week</option>
                        <option style={optionStyle} value="1m">1 Month</option>
                    </select>

                    <Input
                        value={cooldownMinutes}
                        onChange={(e) => setCooldownMinutes(e.target.value)}
                        placeholder="Cooldown min"
                        className="h-9 bg-white/5 border-white/10 text-[11px] font-semibold"
                    />

                    <Button
                        onClick={createAlert}
                        disabled={!effectiveTicker || !targetValue || saving}
                        className="h-9 bg-primary hover:bg-primary/90 text-white text-[11px] font-bold uppercase tracking-wide gap-1.5 min-w-0"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        {saving ? "Adding..." : "Add"}
                    </Button>
                </div>
                )}
                <Input
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note for this alert"
                    className="mt-2 h-9 bg-white/5 border-white/10 text-[11px]"
                />
                <div className="mt-2 text-[10px] text-muted-foreground">
                    Backlog: Gmail delivery + scheduled checks.
                </div>
            </MagicCard>

            <div className="space-y-3">
                {loading ? (
                    <div className="text-xs text-muted-foreground/60 uppercase tracking-widest font-bold">Loading alerts...</div>
                ) : alerts.length === 0 ? (
                    <div className="text-xs text-muted-foreground/60 uppercase tracking-widest font-bold">No alerts yet.</div>
                ) : (
                    alerts.map((a) => (
                        <MagicCard key={a.id} className="p-4 border-white/10 bg-white/[0.02]">
                            <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1.5">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-black">{a.ticker}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
                                            {labelForType(a.alertType)}
                                        </span>
                                        {a.triggeredNow && (
                                            <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
                                                <AlertTriangle className="w-3 h-3" />
                                                Triggered
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        Current: {a.market.currentPrice.toFixed(2)} ({a.market.pct1d >= 0 ? "+" : ""}{a.market.pct1d.toFixed(2)}% 1D)
                                    </div>
                                    <div className="text-xs text-muted-foreground/80">
                                        Rule: {a.payload.type.includes("PRICE")
                                            ? `${a.payload.type === "PRICE_ABOVE" ? ">= " : "<= "}${a.payload.targetPrice ?? "N/A"}`
                                            : `${a.payload.type === "PERCENT_CHANGE_UP" ? ">=" : "<="} ${a.payload.percentChange ?? "N/A"}% (${a.payload.window || "1d"})`}
                                    </div>
                                    {a.payload.note ? <div className="text-xs text-muted-foreground/60">{a.payload.note}</div> : null}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="ghost"
                                        onClick={() => toggleAlert(a.id, !(a.payload.active !== false))}
                                        className="h-9 px-2 border border-white/10 hover:bg-white/10"
                                    >
                                        <Power className={`w-4 h-4 ${(a.payload.active !== false) ? "text-emerald-400" : "text-muted-foreground"}`} />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        onClick={() => removeAlert(a.id)}
                                        className="h-9 px-2 border border-white/10 hover:bg-rose-500/10"
                                    >
                                        <Trash2 className="w-4 h-4 text-rose-400" />
                                    </Button>
                                </div>
                            </div>
                        </MagicCard>
                    ))
                )}
            </div>
        </div>
    );
}
