import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query || query.length < 1) {
        return NextResponse.json({ quotes: [] });
    }

    try {
        console.log("Search query:", query);
        console.log("Yahoo Finance API URL:", `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(query)}&quotesCount=10&newsCount=0`);

        // Yahoo Finance v1 search endpoint
        const response = await fetch(
            `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(query)}&quotesCount=10&newsCount=0`,
            {
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Yahoo Finance API error: ${response.status}`);
        }

        const data = await response.json();

        // Filter and map to a clean format
        // We include EQUITY (stocks) and ETF
        const quotes = (data.quotes || [])
            .filter((quote: any) =>
                quote.quoteType === "EQUITY" ||
                quote.quoteType === "ETF" ||
                quote.quoteType === "INDEX"
            )
            .map((quote: any) => ({
                symbol: quote.symbol,
                name: quote.shortname || quote.longname || quote.symbol,
                exchange: quote.exchange,
                type: quote.quoteType
            }))
            .slice(0, 8); // Limit to top 8 results

        return NextResponse.json({ quotes });
    } catch (error) {
        console.error("Search API Error:", error);
        return NextResponse.json({ error: "Failed to fetch suggestions" }, { status: 500 });
    }
}
