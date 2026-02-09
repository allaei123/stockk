import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOrCreateUser } from "@/lib/user";
import {
    type AlertType,
    type AlertWindow,
    type AlertPayload,
    evaluateAlert,
    getMarketSnapshotsByTicker,
    parsePayload,
} from "@/lib/alerts";

export async function GET(req: NextRequest) {
    try {
        const user = await getOrCreateUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const tickerParam = req.nextUrl.searchParams.get("ticker");
        const alerts = await prisma.alert.findMany({
            where: {
                userId: user.id,
                ...(tickerParam ? { ticker: tickerParam.toUpperCase() } : {}),
            },
            orderBy: { createdAt: "desc" },
        });

        const marketByTicker = await getMarketSnapshotsByTicker(alerts.map((a) => a.ticker));

        const enriched = alerts.map((alert) => {
            const payload = parsePayload(alert.payloadJson);
            const market = marketByTicker.get(alert.ticker.toUpperCase()) || {
                currentPrice: 0,
                pct1d: 0,
                pct1w: 0,
                pct1m: 0,
                currency: "USD",
            };
            const triggeredNow = evaluateAlert(payload, market);

            return {
                id: alert.id,
                ticker: alert.ticker,
                alertType: alert.alertType,
                createdAt: alert.createdAt,
                deliveredAt: alert.deliveredAt,
                payload,
                market,
                triggeredNow,
            };
        });

        return NextResponse.json(enriched);
    } catch (error) {
        console.error("Alerts GET Error:", error);
        return NextResponse.json({ error: "Failed to fetch alerts" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const user = await getOrCreateUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const ticker = String(body?.ticker || "").toUpperCase().trim();
        const type = body?.type as AlertType;
        if (!ticker) return NextResponse.json({ error: "Ticker is required" }, { status: 400 });
        if (!type) return NextResponse.json({ error: "Type is required" }, { status: 400 });

        const payload: AlertPayload = {
            type,
            targetPrice: body?.targetPrice != null ? Number(body.targetPrice) : undefined,
            percentChange: body?.percentChange != null ? Number(body.percentChange) : undefined,
            window: (body?.window || "1d") as AlertWindow,
            cooldownMinutes: Number(body?.cooldownMinutes || 0),
            note: String(body?.note || "").slice(0, 300),
            active: body?.active !== false,
        };

        if ((type === "PRICE_ABOVE" || type === "PRICE_BELOW") && (!Number.isFinite(payload.targetPrice) || Number(payload.targetPrice) <= 0)) {
            return NextResponse.json({ error: "Valid target price is required" }, { status: 400 });
        }

        if ((type === "PERCENT_CHANGE_UP" || type === "PERCENT_CHANGE_DOWN") && (!Number.isFinite(payload.percentChange) || Number(payload.percentChange) <= 0)) {
            return NextResponse.json({ error: "Valid percent change is required" }, { status: 400 });
        }

        const created = await prisma.alert.create({
            data: {
                userId: user.id,
                ticker,
                alertType: type,
                payloadJson: JSON.stringify(payload),
            },
        });

        return NextResponse.json({ id: created.id, status: "created" });
    } catch (error) {
        console.error("Alerts POST Error:", error);
        return NextResponse.json({ error: "Failed to create alert" }, { status: 500 });
    }
}

export async function PATCH(req: NextRequest) {
    try {
        const user = await getOrCreateUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        const id = String(body?.id || "");
        if (!id) return NextResponse.json({ error: "Alert id is required" }, { status: 400 });

        const existing = await prisma.alert.findFirst({
            where: { id, userId: user.id },
        });
        if (!existing) return NextResponse.json({ error: "Alert not found" }, { status: 404 });

        const payload = parsePayload(existing.payloadJson);
        const nextPayload: AlertPayload = {
            ...payload,
            active: body?.active != null ? Boolean(body.active) : payload.active,
            note: body?.note != null ? String(body.note).slice(0, 300) : payload.note,
        };

        await prisma.alert.update({
            where: { id },
            data: { payloadJson: JSON.stringify(nextPayload) },
        });

        return NextResponse.json({ status: "updated" });
    } catch (error) {
        console.error("Alerts PATCH Error:", error);
        return NextResponse.json({ error: "Failed to update alert" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const user = await getOrCreateUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const id = req.nextUrl.searchParams.get("id");
        if (!id) return NextResponse.json({ error: "Alert id is required" }, { status: 400 });

        const existing = await prisma.alert.findFirst({
            where: { id, userId: user.id },
        });
        if (!existing) return NextResponse.json({ error: "Alert not found" }, { status: 404 });

        await prisma.alert.delete({ where: { id } });
        return NextResponse.json({ status: "deleted" });
    } catch (error) {
        console.error("Alerts DELETE Error:", error);
        return NextResponse.json({ error: "Failed to delete alert" }, { status: 500 });
    }
}
