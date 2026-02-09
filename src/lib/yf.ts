import { spawn } from "child_process";
import path from "path";

export interface YFData {
    symbol: string | null;
    companyName: string | null;
    price: number | null;
    changePercent: number | null;
    marketCap: number | null;
    trailingPE: number | null;
    forwardPE: number | null;
    dividendYield: number | null;
    targetPrice: number | null;
    recommendation: string | null;
    description: string | null;
    ceo: string | null;
    sector: string | null;
    industry: string | null;
    country: string | null;
    website: string | null;
    logoUrl?: string | null;
    currency: string | null;
    fullTimeEmployees: number | null;
    profitMargins: number | null;
    revenueGrowth: number | null;
    ebitdaMargins: number | null;
    enterpriseValue: number | null;
    priceToBook: number | null;
    fiftyTwoWeekHigh: number | null;
    fiftyTwoWeekLow: number | null;
    currentRatio?: number | null;
    quickRatio?: number | null;
    debtToEquity?: number | null;
    returnOnEquity?: number | null;
    returnOnAssets?: number | null;
    grossMargins?: number | null;
    operatingMargins?: number | null;
    targetHigh?: number | null;
    targetMedian?: number | null;
    targetLow?: number | null;
    recommendationMean?: number | null;
    recommendationKey?: string | null;
    analystCount?: number | null;
    history?: {
        date: string;
        open: number;
        high: number;
        low: number;
        close: number;
        volume: number;
    }[];
    financials?: {
        date: string;
        revenue: number;
        netIncome: number;
    }[];
    earnings?: {
        date: string;
        epsEstimated?: number | null;
        epsActual?: number | null;
    }[];
    news?: {
        title?: string;
        site?: string;
        url?: string;
        publishedDate?: string | null;
    }[];
    error?: string;
}

export class YfinanceClient {
    private scriptPath: string;

    constructor() {
        this.scriptPath = path.join(process.cwd(), "src", "lib", "yf_fetch.py");
    }

    async getStockData(ticker: string, period: string = "1m"): Promise<YFData> {
        return new Promise((resolve, reject) => {
            const pythonProcess = spawn("python", [this.scriptPath, ticker, period]);

            let dataString = "";
            let errorString = "";

            pythonProcess.stdout.on("data", (data) => {
                dataString += data.toString();
            });

            pythonProcess.stderr.on("data", (data) => {
                errorString += data.toString();
            });

            pythonProcess.on("close", (code) => {
                if (code !== 0) {
                    return resolve({ error: `Python process exited with code ${code}: ${errorString}`, symbol: ticker } as YFData);
                }

                try {
                    const result = JSON.parse(dataString);
                    resolve(result);
                } catch (e) {
                    resolve({ error: `Failed to parse Python output: ${dataString}`, symbol: ticker } as YFData);
                }
            });
        });
    }
}
