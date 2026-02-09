import { NextResponse } from "next/server";
import { YfinanceClient } from "@/lib/yf";

type IndexConfig = {
    id: string;
    ticker: string;
    name: string;
    country: string;
    countryCode: string;
};

const INDEXES: IndexConfig[] = [
    { id: "1", ticker: "^DJI", name: "Dow Jones USA", country: "USA", countryCode: "US" },
    { id: "2", ticker: "^GSPC", name: "S&P 500 USA", country: "USA", countryCode: "US" },
    { id: "3", ticker: "^IXIC", name: "Nasdaq USA", country: "USA", countryCode: "US" },
    { id: "4", ticker: "^GSPTSE", name: "TSX Canada", country: "Canada", countryCode: "CA" },
    { id: "5", ticker: "^MXX", name: "Grupo BMV Mexico", country: "Mexico", countryCode: "MX" },
    { id: "6", ticker: "^BVSP", name: "Ibovespa Brazil", country: "Brazil", countryCode: "BR" },
];

export async function GET() {
    const yf = new YfinanceClient();

    try {
        const rows = await Promise.all(
            INDEXES.map(async (index) => {
                const result = await yf.getStockData(index.ticker, "1y");
                const history = (result.history || [])
                    .filter((h) => Number.isFinite(h.close) && Number.isFinite(h.volume))
                    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

                const last = history[history.length - 1];
                const prev = history[history.length - 2];
                const yearStart = history[0];
                const closeSeries = history.slice(-12).map((h) => h.close);

                const price = Number.isFinite(result.price) ? Number(result.price) : (last?.close || 0);
                const dailyChange = last && prev ? last.close - prev.close : 0;
                const dailyChangePercent = last && prev && prev.close !== 0 ? (dailyChange / prev.close) * 100 : (result.changePercent || 0) * 100;
                const ytdReturn = yearStart && yearStart.close !== 0 && last ? ((last.close - yearStart.close) / yearStart.close) * 100 : 0;
                const marketCapB = result.marketCap ? result.marketCap / 1_000_000_000 : 0;
                const volumeM = last ? last.volume / 1_000_000 : 0;
                const divYieldPct = result.dividendYield ? result.dividendYield * 100 : 0;

                return {
                    id: index.id,
                    name: result.companyName || index.name,
                    country: index.country,
                    countryCode: index.countryCode,
                    ytdReturn,
                    pltmEps: result.trailingPE,
                    divYield: divYieldPct,
                    marketCap: marketCapB,
                    volume: volumeM,
                    chartData: closeSeries.length > 1 ? closeSeries : [price, price],
                    price,
                    dailyChange,
                    dailyChangePercent,
                };
            })
        );

        return NextResponse.json(rows, {
            headers: {
                "Cache-Control": "s-maxage=120, stale-while-revalidate=300",
            },
        });
    } catch (error) {
        console.error("Market pulse error:", error);
        return NextResponse.json({ error: "Failed to fetch market pulse data" }, { status: 500 });
    }
}
