
import { MassiveClient } from './src/lib/massive';
import { BavestClient } from './src/lib/bavest';

async function testMassive() {
    console.log("Testing Massive AI...");
    const client = new MassiveClient();
    try {
        const result = await client.generateAnalysis("AAPL", { test: true });
        console.log("Massive Results:", result);
    } catch (e) {
        console.error("Massive Failed:", e);
    }
}

async function testBavest() {
    console.log("Testing Bavest...");
    const client = new BavestClient();
    try {
        const sentiment = await client.getSentiment("AAPL");
        console.log("Bavest Sentiment:", sentiment);
    } catch (e) {
        console.error("Bavest Failed:", e);
    }
}

// Note: To run this, you'd need a ts-node or similar environment.
// I will attempt to run it or just check the logic based on research.
// testMassive();
// testBavest();
