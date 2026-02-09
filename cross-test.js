
const KEY = "bdRB_WpBC6W28L1LTrv1y6Np9Q7kSFOQ";

async function testBavestWithKey() {
    console.log("Testing Bavest with Massive Key as x-api-key...");
    const url = "https://api.bavest.co/v1/sentiment?symbol=AAPL";
    try {
        const res = await fetch(url, {
            headers: { "x-api-key": KEY }
        });
        console.log(`Status: ${res.status}`);
        const text = await res.text();
        console.log("Response:", text.substring(0, 200));
        if (res.ok) console.log("SUCCESS: Key belongs to Bavest!");
    } catch (e) {
        console.error("Fetch failed:", e.message);
    }
}

async function testMassiveAI() {
    console.log("\nTesting Massive.io/ai endpoints...");
    // Hypothesizing key format
    const endpoints = [
        "https://api.massive.io/v1/analysis",
        "https://api.massive.ai/v1/generate"
    ];
    for (const url of endpoints) {
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ ticker: "AAPL" })
            });
            console.log(`URL: ${url} Status: ${res.status}`);
        } catch (e) { }
    }
}

testBavestWithKey();
testMassiveAI();
