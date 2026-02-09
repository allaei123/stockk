/**
 * Massive.com AI API Client
 * Using key: bdRB_WpBC6W28L1LTrv1y6Np9Q7kSFOQ
 */

export class MassiveClient {
    private apiKey: string = "bdRB_WpBC6W28L1LTrv1y6Np9Q7kSFOQ";

    async generateAnalysis(ticker: string, marketData: any) {
        try {
            const response = await fetch(`https://api.massive.com/v1/analysis?ticker=${ticker}`, {
                headers: {
                    "Authorization": `Bearer ${this.apiKey}`,
                    "Content-Type": "application/json"
                }
            });
            if (!response.ok) throw new Error(`Massive API error: ${response.status}`);
            const data = await response.json();
            return data.summary || `Analysis for ${ticker} completed by Massive AI.`;
        } catch (error: any) {
            console.error("Massive Analysis Failed:", error);
            return `Massive AI could not process ${ticker} at this time. (Error: ${error.message})`;
        }
    }
}
