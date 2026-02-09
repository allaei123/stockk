export interface FinnhubPriceTarget {
    targetHigh?: number | null;
    targetLow?: number | null;
    targetMean?: number | null;
    targetMedian?: number | null;
}

export interface FinnhubRecommendation {
    buy?: number;
    hold?: number;
    sell?: number;
    strongBuy?: number;
    strongSell?: number;
}

export interface FinnhubInstitutionalHolder {
    name?: string;
    share?: number;
    change?: number;
}

export interface FinnhubInsiderTrade {
    name?: string;
    transactionDate?: string;
    transactionCode?: string;
    change?: number;
}

export class FinnhubClient {
    private apiKey: string;
    private baseUrl: string;

    constructor(apiKey?: string) {
        this.apiKey = apiKey || process.env.FINNHUB_API_KEY || "";
        this.baseUrl = process.env.FINNHUB_BASE_URL || "https://finnhub.io/api/v1";
    }

    private isReady() {
        return Boolean(this.apiKey && this.apiKey.trim().length > 0);
    }

    private async fetch<T>(endpoint: string): Promise<T | null> {
        if (!this.isReady()) return null;
        const separator = endpoint.includes("?") ? "&" : "?";
        const url = `${this.baseUrl}${endpoint}${separator}token=${this.apiKey}`;
        const res = await fetch(url, { next: { revalidate: 0 } });
        if (!res.ok) {
            const body = await res.text().catch(() => "");
            if (res.status !== 401 && res.status !== 403) {
                console.error(`[Finnhub] Error ${res.status}: ${res.statusText} - ${body}`);
            }
            return null;
        }
        return res.json() as Promise<T>;
    }

    async getPeers(ticker: string): Promise<string[]> {
        const data = await this.fetch<string[]>(`/stock/peers?symbol=${encodeURIComponent(ticker)}`);
        if (!Array.isArray(data)) return [];
        return data.filter((p) => typeof p === "string" && p.toUpperCase() !== ticker.toUpperCase()).slice(0, 8);
    }

    async getInstitutionalOwnership(ticker: string): Promise<FinnhubInstitutionalHolder[]> {
        const data = await this.fetch<{ data?: FinnhubInstitutionalHolder[] }>(
            `/stock/institutional-ownership?symbol=${encodeURIComponent(ticker)}&limit=10`
        );
        return Array.isArray(data?.data) ? data.data : [];
    }

    async getInsiderTransactions(ticker: string): Promise<FinnhubInsiderTrade[]> {
        const data = await this.fetch<{ data?: FinnhubInsiderTrade[] }>(
            `/stock/insider-transactions?symbol=${encodeURIComponent(ticker)}`
        );
        return Array.isArray(data?.data) ? data.data.slice(0, 10) : [];
    }

    async getPriceTarget(ticker: string): Promise<FinnhubPriceTarget | null> {
        const data = await this.fetch<FinnhubPriceTarget>(
            `/stock/price-target?symbol=${encodeURIComponent(ticker)}`
        );
        return data || null;
    }

    async getRecommendationTrend(ticker: string): Promise<FinnhubRecommendation | null> {
        const data = await this.fetch<Array<FinnhubRecommendation>>(
            `/stock/recommendation?symbol=${encodeURIComponent(ticker)}`
        );
        if (!Array.isArray(data) || !data.length) return null;
        return data[0] || null;
    }
}
