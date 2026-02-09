const FMP_BASE_URL = "https://financialmodelingprep.com/api/v3";
const FMP_STABLE_URL = "https://financialmodelingprep.com/stable";

export interface FmpProfile {
    symbol: string;
    price: number;
    beta: number;
    volAvg: number;
    mktCap: number;
    lastDiv: number;
    range: string;
    changes: number;
    companyName: string;
    currency: string;
    isin: string;
    cusip: string;
    exchange: string;
    exchangeShortName: string;
    industry: string;
    website: string;
    description: string;
    ceo: string;
    sector: string;
    country: string;
    fullTimeEmployees: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    dcfDiff: number;
    dcf: number;
    image: string;
    ipoDate: string;
    defaultImage: boolean;
    isEtf: boolean;
    isActivelyTrading: boolean;
    isAdr: boolean;
    isFund: boolean;
}

export interface FmpNewsItem {
    symbol: string;
    publishedDate: string;
    title: string;
    image: string;
    site: string;
    text: string;
    url: string;
}

export interface FmpEarningsItem {
    date: string;
    epsEstimated?: number;
    epsActual?: number;
    revenueEstimated?: number;
    revenueActual?: number;
}

export interface FmpInstitutionalHolder {
    holder?: string;
    shares?: number;
    dateReported?: string;
    change?: number;
    weightPercentage?: number;
}

export interface FmpInsiderTrade {
    name?: string;
    relation?: string;
    transactionDate?: string;
    transactionType?: string;
    securitiesTransacted?: number;
    price?: number;
    value?: number;
}

export interface FmpPeers {
    symbol: string;
    peersList: string[];
}

export interface FmpKeyMetrics {
    symbol: string;
    date: string;
    revenuePerShare: number;
    netIncomePerShare: number;
    operatingCashFlowPerShare: number;
    freeCashFlowPerShare: number;
    cashPerShare: number;
    bookValuePerShare: number;
    tangibleBookValuePerShare: number;
    shareholdersEquityPerShare: number;
    interestDebtPerShare: number;
    marketCap: number;
    enterpriseValue: number;
    peRatio: number;
    priceToSalesRatio: number;
    pbRatio: number;
    ptbRatio: number;
    evToSales: number;
    enterpriseValueOverEBITDA: number;
    evToOperatingCashFlow: number;
    evToFreeCashFlow: number;
    earningsYield: number;
    freeCashFlowYield: number;
    debtToEquity: number;
    debtToAssets: number;
    netDebtToEBITDA: number;
    currentRatio: number;
    interestCoverage: number;
    incomeQuality: number;
    dividendYield: number;
    payoutRatio: number;
    salesGeneralAndAdministrativeToRevenue: number;
    researchAndDdevelopementToRevenue: number;
    intangiblesToTotalAssets: number;
    capexToOperatingCashFlow: number;
    capexToRevenue: number;
    capexToDepreciation: number;
    stockBasedCompensationToRevenue: number;
    grahamNumber: number;
    roic: number;
    returnOnTangibleAssets: number;
    grahamNetNet: number;
    workingCapital: number;
    tangibleAssetValue: number;
    netCurrentAssetValue: number;
    investedCapital: number;
    averageReceivables: number;
    averagePayables: number;
    averageInventory: number;
    daysSalesOutstanding: number;
    daysPayablesOutstanding: number;
    daysOfInventoryOnHand: number;
    receivablesTurnover: number;
    payablesTurnover: number;
    inventoryTurnover: number;
    roe: number;
    capexPerShare: number;
}

export class FmpClient {
    private apiKey: string;

    constructor(apiKey?: string) {
        this.apiKey = apiKey || process.env.FMP_API_KEY || "";
        console.log(`[FMP] Initialized with key length: ${this.apiKey.length}`);
        if (!this.apiKey) {
            console.error("[FMP] Missing API Key");
        }
    }

    private async fetch<T>(endpoint: string): Promise<T> {
        const url = `${FMP_BASE_URL}${endpoint}?apikey=${this.apiKey}`;
        console.log(`[FMP] Fetching: ${endpoint}`);
        const res = await fetch(url);

        if (!res.ok) {
            const errorBody = await res.text().catch(() => "No error body");
            if (res.status !== 401 && res.status !== 403) {
                console.error(`[FMP] Error ${res.status}: ${res.statusText} - ${errorBody}`);
            }
            if (res.status === 401 || res.status === 403) {
                // Fail soft for invalid keys so UI can continue with other data sources
                return [] as T;
            }
            if (res.status === 429) {
                throw new Error("FMP API Rate Limit Exceeded. Please try again later.");
            }
            throw new Error(`FMP API Error ${res.status}: ${res.statusText}`);
        }
        return res.json();
    }

    private async fetchStable<T>(endpoint: string): Promise<T> {
        const url = `${FMP_STABLE_URL}${endpoint}?apikey=${this.apiKey}`;
        console.log(`[FMP] Fetching stable: ${endpoint}`);
        const res = await fetch(url);

        if (!res.ok) {
            const errorBody = await res.text().catch(() => "No error body");
            if (res.status !== 401 && res.status !== 403) {
                console.error(`[FMP] Stable error ${res.status}: ${res.statusText} - ${errorBody}`);
            }
            if (res.status === 401 || res.status === 403) {
                throw new Error("FMP stable endpoint unauthorized.");
            }
            if (res.status === 429) {
                throw new Error("FMP API Rate Limit Exceeded. Please try again later.");
            }
            throw new Error(`FMP API Error ${res.status}: ${res.statusText}`);
        }
        return res.json();
    }

    async getProfile(ticker: string): Promise<FmpProfile | null> {
        const data = await this.fetch<FmpProfile[]>(`/profile/${ticker}`);
        return data[0] || null;
    }

    async getQuote(ticker: string) {
        const data = await this.fetch<any[]>(`/quote/${ticker}`);
        return data[0] || null;
    }

    async getNews(ticker: string, limit = 10): Promise<FmpNewsItem[]> {
        return this.fetch<FmpNewsItem[]>(`/stock_news?tickers=${ticker}&limit=${limit}`);
    }

    async getKeyMetrics(ticker: string, limit = 1): Promise<FmpKeyMetrics | null> {
        const data = await this.fetch<FmpKeyMetrics[]>(`/key-metrics-ttm/${ticker}?limit=${limit}`);
        return data[0] || null;
    }

    async getFinancialStatements(ticker: string, limit = 5) {
        return this.fetch<any[]>(`/income-statement/${ticker}?limit=${limit}`);
    }

    async getRatiosTTM(ticker: string): Promise<any[]> {
        try {
            return await this.fetchStable<any[]>(`/ratios-ttm?symbol=${ticker}`);
        } catch (e) {
            return this.fetch<any[]>(`/ratios-ttm?symbol=${ticker}`);
        }
    }

    async getRatios(ticker: string, limit = 8): Promise<any[]> {
        try {
            return await this.fetchStable<any[]>(`/ratios?symbol=${ticker}&limit=${limit}`);
        } catch (e) {
            return this.fetch<any[]>(`/ratios?symbol=${ticker}&limit=${limit}`);
        }
    }

    async getPriceTargetConsensus(ticker: string): Promise<any[]> {
        try {
            return await this.fetchStable<any[]>(`/price-target-consensus?symbol=${ticker}`);
        } catch (e) {
            return this.fetch<any[]>(`/price-target-consensus?symbol=${ticker}`);
        }
    }

    async getRatingsSnapshot(ticker: string): Promise<any[]> {
        try {
            return await this.fetchStable<any[]>(`/ratings-snapshot?symbol=${ticker}`);
        } catch (e) {
            return this.fetch<any[]>(`/ratings-snapshot?symbol=${ticker}`);
        }
    }

    async getEarnings(ticker: string, limit = 8): Promise<FmpEarningsItem[]> {
        const data = await this.fetch<FmpEarningsItem[]>(`/historical/earning_calendar/${ticker}?limit=${limit}`);
        return Array.isArray(data) ? data : [];
    }

    async getPeers(ticker: string): Promise<FmpPeers | null> {
        const data = await this.fetch<FmpPeers[]>(`/stock_peers?symbol=${ticker}`);
        return data[0] || null;
    }

    async getInstitutionalHolders(ticker: string): Promise<FmpInstitutionalHolder[]> {
        return this.fetch<FmpInstitutionalHolder[]>(`/institutional-holder/${ticker}`);
    }

    async getInsiderTrading(ticker: string): Promise<FmpInsiderTrade[]> {
        return this.fetch<FmpInsiderTrade[]>(`/insider-trading/${ticker}`);
    }

    // Helper to "Get Everything" needed for a report
    async getFullReportData(ticker: string): Promise<{
        profile: FmpProfile | null;
        quote: any;
        news: FmpNewsItem[];
        metrics: FmpKeyMetrics | null;
        ratios?: any[];
        priceTarget?: any[];
        ratings?: any[];
        earnings?: FmpEarningsItem[];
        peers?: FmpPeers | null;
        institutional?: FmpInstitutionalHolder[];
        insider?: FmpInsiderTrade[];
        aiSummary?: string;
        bavest?: any;
        massive?: any;
        financials?: any[];
    }> {
        // Simple Demo Mode for placeholder keys
        if (this.apiKey === "YOUR_KEY_HERE" || !this.apiKey) {
            console.log(`[FMP] DEMO MODE active for ${ticker}`);
            const { MOCK_REPORT_DATA } = await import("./mock-data");
            return {
                ...MOCK_REPORT_DATA,
                profile: { ...MOCK_REPORT_DATA.profile, symbol: ticker.toUpperCase() },
                quote: { ...MOCK_REPORT_DATA.quote, symbol: ticker.toUpperCase() }
            };
        }

        const [profile, quote, news, metrics, financials, earnings, peers, institutional, insider, ratios, ratiosHistory, priceTarget, ratings] = await Promise.all([
            this.getProfile(ticker),
            this.getQuote(ticker),
            this.getNews(ticker),
            this.getKeyMetrics(ticker),
            this.getFinancialStatements(ticker),
            this.getEarnings(ticker).catch(() => []),
            this.getPeers(ticker).catch(() => null),
            this.getInstitutionalHolders(ticker).catch(() => []),
            this.getInsiderTrading(ticker).catch(() => []),
            this.getRatiosTTM(ticker).catch(() => []),
            this.getRatios(ticker).catch(() => []),
            this.getPriceTargetConsensus(ticker).catch(() => []),
            this.getRatingsSnapshot(ticker).catch(() => []),
        ]);
        return { profile, quote, news, metrics, financials, earnings, peers, institutional, insider, ratios, ratiosHistory, priceTarget, ratings };
    }
}

