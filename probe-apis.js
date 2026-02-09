
const MASSIVE_KEY = "bdRB_WpBC6W28L1LTrv1y6Np9Q7kSFOQ";

async function probeMassive() {
    console.log("Probing Massive.com...");
    const endpoints = [
        `https://api.massive.com/v1/market/quote/AAPL?apikey=${MASSIVE_KEY}`,
        `https://api.massive.ai/v1/analysis?ticker=AAPL&apikey=${MASSIVE_KEY}`,
        `https://massive.com/api/v1/quote/AAPL?key=${MASSIVE_KEY}`
    ];

    for (const url of endpoints) {
        try {
            console.log(`Trying: ${url}`);
            const res = await fetch(url);
            console.log(`Status: ${res.status}`);
            if (res.ok) {
                const data = await res.json();
                console.log("Success!", JSON.stringify(data).substring(0, 100));
            }
        } catch (e) {
            console.error(`Failed ${url}:`, e.message);
        }
    }
}

async function probeBavest() {
    console.log("\nProbing Bavest.co...");
    const endpoints = [
        "https://api.bavest.co/v1/sentiment/AAPL",
        "https://api.bavest.co/v1/quote/AAPL",
        "https://public.bavest.co/v1/ticker/AAPL"
    ];

    for (const url of endpoints) {
        try {
            console.log(`Trying: ${url}`);
            const res = await fetch(url);
            console.log(`Status: ${res.status}`);
            if (res.ok) {
                const data = await res.json();
                console.log("Success!", JSON.stringify(data).substring(0, 100));
            }
        } catch (e) {
            console.error(`Failed ${url}:`, e.message);
        }
    }
}

probeMassive();
probeBavest();
