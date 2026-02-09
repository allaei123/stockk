import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
    try {
        const { message, ticker, context, metrics } = await req.json();

        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

        const prompt = `
            Role: You are "EquityLens AI Intelligence", a elite financial analyst bot.
            Target Company: ${ticker}
            Context Info: ${context}
            Live Metrics: ${JSON.stringify(metrics)}

            Instructions:
            1. Provide professional, data-driven, and concise insights.
            2. Use the provided Live Metrics to ground your answer in reality.
            3. Use Markdown for better readability (bullet points, bold text).
            4. If the user asks about valuation, mention things like P/E or Market Cap if available in metrics.
            5. Always maintain a neutral, analytical tone. Do not give financial advice, only analysis.
            6. If you don't know something about specific recent news NOT in context, state that clearly.

            User Question: ${message}
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ reply: text });
    } catch (error: any) {
        console.error("Chat API Error:", error);
        // Extract the most meaningful error message
        const errorMessage = error.message || "Failed to process chat";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
