const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function test() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return;

    // Use v1 explicitly if v1beta is failing for some reason, though SDK defaults to v1beta for some methods
    const genAI = new GoogleGenerativeAI(key);

    try {
        console.log("Listing models...");
        // The SDK doesn't have a direct listModels on genAI, usually it's a separate call to the API or through a specific client
        // But we can try a few common names
        const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro", "gemini-1.0-pro"];

        for (const m of models) {
            try {
                const model = genAI.getGenerativeModel({ model: m });
                const result = await model.generateContent("hi");
                console.log(`Model ${m}: OK`);
                break;
            } catch (e) {
                console.log(`Model ${m}: FAILED (${e.status})`);
            }
        }
    } catch (e) {
        console.error("Critical Failure:", e.message);
    }
}

test();
