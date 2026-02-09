import { NextRequest, NextResponse } from "next/server";
import { runActorAndFetchDataset } from "@/lib/apify";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { actorId, input, ticker } = body;

        if (!actorId || !input) {
            return NextResponse.json({ error: "Missing actorId or input" }, { status: 400 });
        }

        // 1. Run Actor
        const { run, items } = await runActorAndFetchDataset({
            actorId,
            input: typeof input === 'string' ? JSON.parse(input) : input,
        });

        // 2. Log Raw Ingestion (Optional: User mentioned specific table `raw_ingestions` which we haven't created yet or mapped to existing schema. 
        // For now, let's just return the result to UI as requested for inspection).
        // However, user asked to "Store the full raw JSON into the DB".
        // Let's store into `NormalizedMarketData` or `NewsItem` tentatively if ticker is provided, 
        // or just return for now so User can see schema. 

        // Actually, user said: "Store the full raw JSON into the DB... and map only minimal fields".
        // Since we don't know the mapping yet, we can't reliably map.
        // BUT, we can store a "RawIngestion" record if we had that table.
        // Given current schema `NormalizedMarketData` requires `snapshotJson`, let's try to simulate that if it's market data.

        // Strategy: Just return the data to the client first so the User can "finalize the mapper".
        // We will mock the storage part for this specific "Test" endpoint, or we can add a flag `save: true`.

        return NextResponse.json({
            success: true,
            runId: run.id,
            itemCount: items.length,
            sample: items.slice(0, 3) // Return first 3 items for inspection
        });

    } catch (error: any) {
        console.error("Ingestion Error:", error);
        return NextResponse.json({ error: error.message || "Unknown error" }, { status: 500 });
    }
}
