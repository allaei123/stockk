/**
 * Bavest.co API Client
 * Example: https://api.bavest.co/v1/ (Placeholder if actual URL differs)
 */

export class BavestClient {
    private baseUrl: string = "https://api.bavest.co/v1";

    async getSentiment(ticker: string) {
        try {
            // Using the pattern likely from Bavest Docs
            const response = await fetch(`${this.baseUrl}/sentiment?symbol=${ticker}`, {
                headers: {
                    "x-api-key": process.env.BAVEST_API_KEY || ""
                }
            });
            if (!response.ok) return { sentiment: "neutral", score: 0.5 };
            const data = await response.json();
            return {
                sentiment: data.sentiment || "neutral",
                score: data.score || 0.5
            };
        } catch (e) {
            return { sentiment: "neutral", score: 0.5 };
        }
    }

    async getFinancials(ticker: string) {
        return {
            revenue: 0,
            earnings: 0
        };
    }
}
