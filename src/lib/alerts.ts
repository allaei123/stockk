import { YfinanceClient } from "@/lib/yf";

export type AlertType = "PRICE_ABOVE" | "PRICE_BELOW" | "PERCENT_CHANGE_UP" | "PERCENT_CHANGE_DOWN";
export type AlertWindow = "1d" | "1w" | "1m";

export interface AlertPayload {
    type: AlertType;
    targetPrice?: number;
    percentChange?: number;
    window?: AlertWindow;
    cooldownMinutes?: number;
    note?: string;
    active?: boolean;
}

export interface MarketSnapshot {
    currentPrice: number;
    pct1d: number;
    pct1w: number;
    pct1m: number;
    currency: string;
}

export function parsePayload(payloadJson: string): AlertPayload {
    try {
        const parsed = JSON.parse(payloadJson);
        return {
            type: parsed?.type,
            targetPrice: parsed?.targetPrice,
            percentChange: parsed?.percentChange,
            window: parsed?.window || "1d",
            cooldownMinutes: Number(parsed?.cooldownMinutes || 0),
            note: parsed?.note || "",
            active: parsed?.active !== false,
        };
    } catch {
        return { type: "PRICE_ABOVE", active: false };
    }
}

export function evaluateAlert(payload: AlertPayload, market: MarketSnapshot) {
    if (!payload.active) return false;

    if (payload.type === "PRICE_ABOVE" && Number.isFinite(payload.targetPrice)) {
        return market.currentPrice >= Number(payload.targetPrice);
    }
    if (payload.type === "PRICE_BELOW" && Number.isFinite(payload.targetPrice)) {
        return market.currentPrice <= Number(payload.targetPrice);
    }
    if (payload.type === "PERCENT_CHANGE_UP" && Number.isFinite(payload.percentChange)) {
        const basis = payload.window === "1w" ? market.pct1w : payload.window === "1m" ? market.pct1m : market.pct1d;
        return basis >= Number(payload.percentChange);
    }
    if (payload.type === "PERCENT_CHANGE_DOWN" && Number.isFinite(payload.percentChange)) {
        const basis = payload.window === "1w" ? market.pct1w : payload.window === "1m" ? market.pct1m : market.pct1d;
        return basis <= -Math.abs(Number(payload.percentChange));
    }
    return false;
}

export async function getMarketSnapshotsByTicker(tickers: string[]) {
    const unique = [...new Set(tickers.map((t) => t.toUpperCase()))];
    const yf = new YfinanceClient();
    const map = new Map<string, MarketSnapshot>();

    await Promise.all(
        unique.map(async (ticker) => {
            const data = await yf.getStockData(ticker, "1m");
            const history = data?.history || [];
            const currentPrice = Number(data?.price ?? history[history.length - 1]?.close ?? 0);
            const prevDay = Number(history[history.length - 2]?.close ?? currentPrice);
            const weekStart = Number(history[Math.max(0, history.length - 6)]?.close ?? history[0]?.close ?? currentPrice);
            const monthStart = Number(history[0]?.close ?? currentPrice);

            const pct1d = prevDay ? ((currentPrice - prevDay) / prevDay) * 100 : 0;
            const pct1w = weekStart ? ((currentPrice - weekStart) / weekStart) * 100 : 0;
            const pct1m = monthStart ? ((currentPrice - monthStart) / monthStart) * 100 : 0;

            map.set(ticker, {
                currentPrice,
                pct1d,
                pct1w,
                pct1m,
                currency: data?.currency || "USD",
            });
        })
    );

    return map;
}

