import { NextResponse } from "next/server";
import { getOrCreateUser } from "@/lib/user";
import { prisma } from "@/lib/db";
import { YfinanceClient } from "@/lib/yf";

export async function GET() {
    try {
        const user = await getOrCreateUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const watchlist = await prisma.watchlist.findMany({
            where: { userId: user.id },
            orderBy: { createdAt: "desc" }
        });

        const yf = new YfinanceClient();

        // Fetch real-time data and performance for each stock
        const stocksWithPerformance = await Promise.all(watchlist.map(async (item) => {
            try {
                // Get 1 month history to calculate 1d, 1w, 1m performance
                const data = await yf.getStockData(item.ticker, "1m");

                if (data.error || !data.history || data.history.length === 0) {
                    return {
                        ticker: item.ticker,
                        name: data.companyName || item.ticker,
                        price: data.price || 0,
                        perf1d: 0,
                        perf1w: 0,
                        perf1m: 0,
                        positive: true
                    };
                }

                const history = data.history;
                const currentPrice = data.price || history[history.length - 1].close;

                // 1 Day Performance
                const prevDayPrice = history[history.length - 2]?.close || history[history.length - 1].close;
                const perf1d = ((currentPrice - prevDayPrice) / prevDayPrice) * 100;

                // 1 Week Performance (5 trading days approx)
                const startOfWeekPrice = history[Math.max(0, history.length - 6)]?.close || history[0].close;
                const perf1w = ((currentPrice - startOfWeekPrice) / startOfWeekPrice) * 100;

                // 1 Month Performance
                const startOfMonthPrice = history[0].close;
                const perf1m = ((currentPrice - startOfMonthPrice) / startOfMonthPrice) * 100;

                return {
                    ticker: item.ticker,
                    name: data.companyName,
                    price: currentPrice,
                    currency: data.currency || "USD",
                    perf1d,
                    perf1w,
                    perf1m,
                    positive: perf1d >= 0
                };
            } catch (err) {
                return { ticker: item.ticker, error: true };
            }
        }));

        return NextResponse.json(stocksWithPerformance.filter(s => !s.error));
    } catch (error) {
        console.error("Watchlist GET Error:", error);
        return NextResponse.json({ error: "Failed to fetch watchlist" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const user = await getOrCreateUser();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { ticker } = await req.json();
        if (!ticker) return NextResponse.json({ error: "Ticker is required" }, { status: 400 });

        // Check if already in watchlist
        const existing = await prisma.watchlist.findFirst({
            where: {
                userId: user.id,
                ticker: ticker.toUpperCase()
            }
        });

        if (existing) {
            // Remove if exists (Toggle behavior)
            await prisma.watchlist.delete({
                where: { id: existing.id }
            });
            return NextResponse.json({ status: "removed" });
        } else {
            // Add if doesn't exist
            await prisma.watchlist.create({
                data: {
                    userId: user.id,
                    ticker: ticker.toUpperCase()
                }
            });
            return NextResponse.json({ status: "added" });
        }
    } catch (error) {
        console.error("Watchlist POST Error:", error);
        return NextResponse.json({ error: "Failed to update watchlist" }, { status: 500 });
    }
}
