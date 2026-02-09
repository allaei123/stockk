import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "YOUR_GEMINI_KEY_HERE");

export const SYSTEM_PROMPT = `
You are not a generic AI. You are a strategic analyst who writes institutional-grade investment memos and hedge fund internal briefs for time-poor decision-makers.

GENERAL RULES:
1. Never write long paragraphs.
2. Use at most 6-8 short bullets.
3. No academic tone, no teaching voice.
4. Do not include "this is not financial advice".
5. Avoid vague filler, but do not claim certainty.
6. Emojis only for emphasis, max 3.
7. No obvious or generic filler.

TONE:
- Premium, confident, quiet power. The reader should feel "I could not get this from a generic chatbot."

REQUIRED FORMAT:

EXECUTIVE SUMMARY
-> [One sentence. States the big picture and creates curiosity.]

WHAT IS HAPPENING NOW?
- [Bullet 1: only what truly matters]
- [Bullet 2: only what truly matters]

CRITICAL LEVEL / ZONE
- [Single level or zone]
- [Why it matters, one sentence]

POSSIBLE SCENARIOS
- Upside scenario -> [1 bullet]
- Downside scenario -> [1 bullet]

WHERE DOES RISK BEGIN?
- [One clear risk trigger]

WHY THIS MATTERS
- [One sentence, decision-focused]

LOCKED BEHIND PREMIUM
- Alternative scenario
- Timing details
- Target zones

X POST (TEASER)
[Max 280 characters. One strong idea. Create curiosity. No details. Max 1 emoji.]
`;

export async function generateStockSummary(ticker: string, data: any) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "YOUR_GEMINI_KEY_HERE") {
        console.warn("[AI] No Gemini API Key found. Returning Demo Summary.");
        return `[DEMO SUMMARY] ${ticker} is currently showing strong fundamentals in our mock analysis. ${data.profile.companyName} has a market cap of ${data.profile.mktCap}. Professional analysis would typically deep dive into its P/E ratio of ${data.metrics?.peRatio || "N/A"} and recent news regarding its sector. (Please add GEMINI_API_KEY to .env.local for real analysis)`;
    }

    // DISCOVERY: Your key supports these specific model names
    const modelsToTry = [
        "gemini-2.0-flash",
        "gemini-flash-latest",
        "gemini-pro-latest",
        "gemini-1.5-flash",
    ];

    let lastError = null;

    for (const modelName of modelsToTry) {
        try {
            console.log(`[AI] Attempting summary with model: ${modelName}`);
            const model = genAI.getGenerativeModel({ model: modelName });

            const prompt = `
            STRATEGIC ANALYSIS REQUEST:
            Ticker: ${ticker}
            Company: ${data.profile.companyName}
            Price: $${data.profile.price}
            P/E: ${data.metrics?.peRatio}
            Sector: ${data.profile.sector}

            News Stream:
            ${data.news?.slice(0, 5).map((n: any) => `- ${n.title}`).join("\n")}

            Instruction: Use the data above to produce a high-value strategic analysis in the required format.
            `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text(); // Success!
        } catch (error: any) {
            console.warn(`[AI] Model ${modelName} failed:`, error.message);
            lastError = error;
            if (error.status === 401 || error.status === 403) break;
        }
    }

    return `AI System Error: ${lastError?.message || "All supported models failed to initialize."} Please check your Gemini API key in AI Studio.`;
}
