import { MagicCard } from "@/components/ui/magic-card";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Sparkles,
    ArrowUpRight,
    ArrowDownRight,
    Globe,
    Users,
    Building2,
    Info,
    Search,
    ChevronLeft,
    TrendingUp,
    MapPin,
    Briefcase
} from "lucide-react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AnalystCard } from "@/components/ai/AnalystCard";
import { PriceChart } from "@/components/charts/PriceChart";
import { FinancialsChart } from "@/components/charts/FinancialsChart";
import { RatiosChart } from "@/components/charts/RatiosChart";
import { ReportTradingWidgets } from "@/components/ui/ReportTradingWidgets";
import { AIChatbot } from "@/components/ai/AIChatbot";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { CompanyProfileModal } from "@/components/ui/CompanyProfileModal";
import { WatchlistToggle } from "@/components/ui/WatchlistToggle";
import { CompanyNarrative } from "@/components/ui/CompanyNarrative";
import { StockAlertsPanel } from "@/components/ui/StockAlertsPanel";
import { AlertToggle } from "@/components/ui/AlertToggle";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function StockReportPage({
    params,
    searchParams
}: {
    params: Promise<{ ticker: string }>,
    searchParams: Promise<{ period?: string }>
}) {
    const resolvedParams = await params;
    const resolvedSearchParams = await searchParams;
    const rawTicker = resolvedParams?.ticker;
    const currentPeriod = resolvedSearchParams?.period || "1m";

    if (!rawTicker) return notFound();

    const ticker = rawTicker.toUpperCase();
    const yf = await import("@/lib/yf");
    const yfClient = new yf.YfinanceClient();
    const { FinnhubClient } = await import("@/lib/finnhub");
    const finnhub = new FinnhubClient();

    let data: any = {};
    try {
        // Fetch real-time data from Yahoo Finance (Primary)
        const yfData = await yfClient.getStockData(ticker, currentPeriod);
        const yfLong = await yfClient.getStockData(ticker, "1y");

        if (yfData && !yfData.error) {
            data.profile = {
                symbol: yfData.symbol,
                companyName: yfData.companyName,
                price: yfData.price,
                changes: yfData.changePercent,
                sector: yfData.sector,
                industry: yfData.industry,
                country: yfData.country,
                ceo: yfData.ceo,
                description: yfData.description,
                website: yfData.website,
                logoUrl: yfData.logoUrl,
                currency: yfData.currency,
                exchangeShortName: "NYSE" // Default or parse from yf
            };
            data.financials = yfData.financials || [];
            data.priceHistory = yfData.history;
            data.news = yfData.news || [];
            data.earnings = yfData.earnings || [];
        }
        if (yfLong && !yfLong.error && yfLong.history?.length) {
            data.priceHistoryLong = yfLong.history;
        }
        data.metrics = yfData;
        data.ratios = [{
            currentRatio: yfData.currentRatio,
            quickRatio: yfData.quickRatio,
            debtEquityRatio: yfData.debtToEquity,
            returnOnEquity: yfData.returnOnEquity,
            returnOnAssets: yfData.returnOnAssets,
            grossProfitMargin: yfData.grossMargins,
            operatingProfitMargin: yfData.operatingMargins,
            assetTurnover: null
        }];
        data.ratiosHistory = [];
        data.priceTarget = [{
            targetHigh: yfData.targetHigh,
            targetMedian: yfData.targetMedian,
            targetLow: yfData.targetLow,
        }];
        data.ratings = [{
            ratingRecommendation: yfData.recommendationKey,
            ratingScore: yfData.recommendationMean,
            ratingBuy: null,
            ratingHold: null,
            ratingSell: null
        }];
        data.peerBenchmarks = [];
        data.institutional = [];
        data.insider = [];

        // Finnhub fallback/augmentation for premium intelligence blocks
        const [peers, institutional, insider, priceTargetFh, recommendationFh] = await Promise.all([
            finnhub.getPeers(ticker).catch(() => []),
            finnhub.getInstitutionalOwnership(ticker).catch(() => []),
            finnhub.getInsiderTransactions(ticker).catch(() => []),
            finnhub.getPriceTarget(ticker).catch(() => null),
            finnhub.getRecommendationTrend(ticker).catch(() => null),
        ]);

        if (peers.length) {
            data.peerBenchmarks = peers.map((p) => ({ symbol: p, pe: null, pb: null }));
        }

        if (institutional.length) {
            data.institutional = institutional.map((h: any) => ({
                holder: h?.name || "Holder",
                shares: h?.share ?? null,
                change: h?.change ?? null
            }));
        }

        if (insider.length) {
            data.insider = insider.map((t: any) => ({
                name: t?.name || "Insider",
                transactionType: t?.transactionCode || "N/A",
                transactionDate: t?.transactionDate || null,
                securitiesTransacted: t?.change ?? null
            }));
        }

        if (priceTargetFh && (!data.priceTarget?.[0]?.targetMedian || !data.priceTarget?.[0]?.targetHigh || !data.priceTarget?.[0]?.targetLow)) {
            data.priceTarget = [{
                targetHigh: priceTargetFh.targetHigh ?? data.priceTarget?.[0]?.targetHigh ?? null,
                targetMedian: priceTargetFh.targetMean ?? priceTargetFh.targetMedian ?? data.priceTarget?.[0]?.targetMedian ?? null,
                targetLow: priceTargetFh.targetLow ?? data.priceTarget?.[0]?.targetLow ?? null,
            }];
        }

        if (recommendationFh) {
            const buy = Number(recommendationFh.strongBuy || 0) + Number(recommendationFh.buy || 0);
            const hold = Number(recommendationFh.hold || 0);
            const sell = Number(recommendationFh.sell || 0) + Number(recommendationFh.strongSell || 0);
            data.ratings = [{
                ...data.ratings?.[0],
                ratingBuy: buy || data.ratings?.[0]?.ratingBuy || null,
                ratingHold: hold || data.ratings?.[0]?.ratingHold || null,
                ratingSell: sell || data.ratings?.[0]?.ratingSell || null,
                ratingRecommendation: data.ratings?.[0]?.ratingRecommendation || yfData.recommendationKey || "N/A",
                ratingScore: data.ratings?.[0]?.ratingScore ?? yfData.recommendationMean ?? null,
            }];
        }

        if (data?.profile) {
            const { generateStockSummary } = await import("@/lib/ai");
            data.aiSummary = await generateStockSummary(ticker, data);

            const { BavestClient } = await import("@/lib/bavest");
            const bavest = new BavestClient();
            data.bavest = await bavest.getSentiment(ticker);
        }
    } catch (e: any) {
        console.error(`Failed to fetch report data for ${ticker}`, e);
    }

    if (!data || !data.profile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black">
                <MagicCard className="p-12 text-center border-white/5 bg-white/[0.02]">
                    <h3 className="font-bold text-3xl mb-4 text-white">Stock not found</h3>
                    <p className="text-muted-foreground mb-8">System could not locate data for {ticker}.</p>
                    <Link href="/dashboard">
                        <Button variant="outline" className="px-8 border-white/10 hover:bg-white/5">Back to Dashboard</Button>
                    </Link>
                </MagicCard>
            </div>
        );
    }

    const { profile, quote, news, metrics, financials } = data;
    const ratios = (data.ratios && data.ratios.length) ? data.ratios[0] : null;
    const ratiosHistory = (data.ratiosHistory && data.ratiosHistory.length) ? data.ratiosHistory : [];
    const priceTarget = (data.priceTarget && data.priceTarget.length) ? data.priceTarget[0] : null;
    const ratings = (data.ratings && data.ratings.length) ? data.ratings[0] : null;
    const isPositive = profile.changes >= 0;

    // Helper function to get currency symbol
    const getCurrencySymbol = (currency?: string): string => {
        const symbols: Record<string, string> = {
            "USD": "$",
            "TRY": "₺",
            "EUR": "€",
            "GBP": "£",
            "JPY": "¥",
            "CNY": "¥",
            "INR": "₹"
        };
        return symbols[currency || "USD"] || "$";
    };

    const percentile = (values: number[], p: number) => {
        if (!values.length) return 0;
        const sorted = [...values].sort((a, b) => a - b);
        const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor(p * (sorted.length - 1))));
        return sorted[idx];
    };

    const stdDev = (values: number[]) => {
        if (!values.length) return 0;
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length;
        return Math.sqrt(variance);
    };

    const premiumHistory = (data.priceHistoryLong && data.priceHistoryLong.length > 20)
        ? data.priceHistoryLong
        : (data.priceHistory || []);
    const closes = premiumHistory.map((h: any) => h?.close).filter((v: any) => Number.isFinite(v));
    const highs = premiumHistory.map((h: any) => h?.high).filter((v: any) => Number.isFinite(v));
    const lows = premiumHistory.map((h: any) => h?.low).filter((v: any) => Number.isFinite(v));
    const returns = closes.slice(1).map((c: number, i: number) => (c - closes[i]) / closes[i]).filter((v: number) => Number.isFinite(v));
    const dailyVol = stdDev(returns);
    const monthVol = dailyVol * Math.sqrt(21);
    const support = percentile(closes, 0.2);
    const resistance = percentile(closes, 0.8);
    const price = Number(profile.price || closes[closes.length - 1] || 0);

    const bullTarget = price * (1 + (2 * monthVol));
    const bearTarget = price * (1 - (2 * monthVol));
    const baseTarget = price * (1 + (0.4 * monthVol));

    const atr = highs.length && lows.length
        ? highs.reduce((acc: number, h: number, i: number) => acc + (h - (lows[i] || h)), 0) / highs.length
        : 0;
    const upperBand = price + atr * 1.5;
    const lowerBand = price - atr * 1.5;

    const earnings = (data.earnings || []).slice().sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const upcomingEarnings = earnings.find((e: any) => new Date(e.date).getTime() > Date.now());
    const lastEarnings = earnings.filter((e: any) => new Date(e.date).getTime() <= Date.now()).slice(0, 4);

    const thesisPoints = [
        metrics?.revenueGrowth > 0 ? "Revenue growth trend remains positive." : null,
        metrics?.profitMargins > 0.1 ? "Profit margins are structurally strong." : null,
        metrics?.debtToEquity && metrics.debtToEquity < 1 ? "Balance sheet leverage remains controlled." : null,
        price > resistance ? "Price is above the upper regime band." : null
    ].filter(Boolean) as string[];

    const antithesisPoints = [
        metrics?.revenueGrowth !== null && metrics?.revenueGrowth < 0 ? "Revenue growth is decelerating." : null,
        metrics?.profitMargins !== null && metrics?.profitMargins < 0.05 ? "Margins are thin versus peers." : null,
        metrics?.debtToEquity && metrics.debtToEquity > 2 ? "Leverage is elevated." : null,
        price < support ? "Price is below the lower regime band." : null
    ].filter(Boolean) as string[];

    const signalParts = [
        {
            label: "Trend",
            score: closes.length > 20 && closes[closes.length - 1] > closes[Math.max(0, closes.length - 21)] ? 65 : 35,
        },
        {
            label: "Momentum",
            score: Number.isFinite(profile.changes) ? (profile.changes >= 0 ? Math.min(80, 50 + profile.changes * 2) : Math.max(20, 50 + profile.changes * 2)) : 50,
        },
        {
            label: "Profitability",
            score: metrics?.profitMargins != null ? Math.max(20, Math.min(85, 45 + Number(metrics.profitMargins) * 200)) : 50,
        },
        {
            label: "Balance Sheet",
            score: metrics?.debtToEquity != null ? Math.max(20, Math.min(80, 75 - Number(metrics.debtToEquity) * 15)) : 50,
        },
        {
            label: "News Flow",
            score: (news?.length || 0) > 0 ? Math.min(70, 45 + (news?.length || 0) * 2) : 40,
        },
    ];
    const signalScore = Math.round(signalParts.reduce((acc, p) => acc + p.score, 0) / signalParts.length);
    const signalLabel = signalScore >= 70 ? "Bullish" : signalScore >= 55 ? "Constructive" : signalScore >= 45 ? "Neutral" : "Cautious";

    // Price Chart Data: Use real history if available, else mock
    const priceChartData = data.priceHistory ? data.priceHistory.map((h: any) => ({
        date: h.date,
        open: h.open,
        high: h.high,
        low: h.low,
        close: h.close,
        volume: h.volume
    })) : Array.from({ length: 30 }, (_, i) => {
        const day = new Date();
        day.setDate(day.getDate() - (29 - i));
        return {
            date: day.toISOString(),
            open: profile.price + (Math.random() - 0.5) * 5,
            high: profile.price + Math.random() * 5,
            low: profile.price - Math.random() * 5,
            close: profile.price + (Math.random() - 0.5) * 5,
            volume: Math.floor(Math.random() * 5000000)
        };
    });

    return (
        <div className="selection:bg-primary/30 font-sans pb-24">

            <main className="max-w-[1400px] mx-auto px-6 py-8">
                <div className="grid grid-cols-12 gap-8">
                    {/* LEFT COL: Primary Intelligence (8 columns) */}
                    <div className="col-span-12 lg:col-span-8 space-y-10">

                        {/* 0. Identity Grid (Restored) */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <IdentityCard icon={<Users className="w-4 h-4 text-blue-400" />} label="Patron / CEO" value={profile.ceo || "N/A"} />
                            <IdentityCard icon={<Briefcase className="w-4 h-4 text-primary" />} label="Sektör" value={profile.sector || "N/A"} />
                            <IdentityCard icon={<MapPin className="w-4 h-4 text-rose-400" />} label="Konum" value={profile.country || "N/A"} />
                            <IdentityCard icon={<Globe className="w-4 h-4 text-emerald-400" />} label="Endüstri" value={profile.industry || "N/A"} />
                        </div>

                        {/* 1. Main Trajectory (Now at top) */}
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4 text-primary" />
                                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Market Trajectory</h3>
                                </div>
                                <div className="flex items-center gap-4">
                                    <AlertToggle />
                                    <WatchlistToggle ticker={ticker} />
                                    <div className={cn(
                                        "px-2 py-1 rounded-md text-[10px] font-black border flex items-center gap-1",
                                        isPositive ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                                    )}>
                                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                        {profile.changes?.toFixed(2)}%
                                    </div>
                                </div>
                            </div>
                            <MagicCard className="p-8 bg-black/40 border-white/5 h-[500px] relative overflow-hidden backdrop-blur-3xl shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />
                                <PriceChart
                                    data={priceChartData}
                                    isPositive={isPositive}
                                    currentPeriod={currentPeriod}
                                />
                            </MagicCard>
                        </div>

                        {/* 2. Fundamental Analysis Grid (New Section) */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-blue-400" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Core Fundamentals</h3>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <MetricCard
                                    label="P/E Ratio"
                                    value={(metrics?.trailingPE ?? metrics?.peRatio) ? Number(metrics.trailingPE ?? metrics.peRatio).toFixed(2) : "N/A"}
                                    subValue={`Fwd: ${(metrics?.forwardPE ?? metrics?.forwardPERatio) ? Number(metrics.forwardPE ?? metrics.forwardPERatio).toFixed(2) : "N/A"}`}
                                />
                                <MetricCard
                                    label="Price/Book"
                                    value={(metrics?.priceToBook ?? metrics?.pbRatio ?? metrics?.ptbRatio) ? Number(metrics.priceToBook ?? metrics.pbRatio ?? metrics.ptbRatio).toFixed(2) : "N/A"}
                                />
                                <MetricCard
                                    label="Employees"
                                    value={(metrics?.fullTimeEmployees ?? profile.fullTimeEmployees) ? Number(metrics.fullTimeEmployees ?? profile.fullTimeEmployees).toLocaleString() : "N/A"}
                                />
                                <MetricCard
                                    label="Market Cap"
                                    value={`$${((Number(metrics?.marketCap ?? profile.mktCap ?? profile.marketCap) || 0) / 1e9).toFixed(2)}B`}
                                />
                                <MetricCard
                                    label="Div. Yield"
                                    value={(metrics?.dividendYield ?? metrics?.trailingAnnualDividendYield) ? `${(Number(metrics.dividendYield ?? metrics.trailingAnnualDividendYield) * 100).toFixed(2)}%` : "N/A"}
                                />
                                <MetricCard
                                    label="Profit Margin"
                                    value={metrics?.profitMargins ? `${(Number(metrics.profitMargins) * 100).toFixed(2)}%` : "N/A"}
                                />
                                <MetricCard
                                    label="52W High"
                                    value={(metrics?.fiftyTwoWeekHigh ?? metrics?.yearHigh) ? `${getCurrencySymbol(metrics?.currency ?? profile.currency)}${Number(metrics.fiftyTwoWeekHigh ?? metrics.yearHigh).toFixed(2)}` : "N/A"}
                                />
                                <MetricCard
                                    label="52W Low"
                                    value={(metrics?.fiftyTwoWeekLow ?? metrics?.yearLow) ? `${getCurrencySymbol(metrics?.currency ?? profile.currency)}${Number(metrics.fiftyTwoWeekLow ?? metrics.yearLow).toFixed(2)}` : "N/A"}
                                />
                            </div>
                        </div>

                        {/* 2.2 Extended Fundamentals */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-blue-400" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Extended Fundamentals</h3>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <MetricCard label="Current Ratio" value={ratios?.currentRatio ? Number(ratios.currentRatio).toFixed(2) : "N/A"} />
                                <MetricCard label="Quick Ratio" value={ratios?.quickRatio ? Number(ratios.quickRatio).toFixed(2) : "N/A"} />
                                <MetricCard label="Debt/Equity" value={ratios?.debtEquityRatio ? Number(ratios.debtEquityRatio).toFixed(2) : (metrics?.debtToEquity ? Number(metrics.debtToEquity).toFixed(2) : "N/A")} />
                                <MetricCard label="ROE" value={ratios?.returnOnEquity ? `${(Number(ratios.returnOnEquity) * 100).toFixed(2)}%` : (metrics?.roe ? `${(Number(metrics.roe) * 100).toFixed(2)}%` : "N/A")} />
                                <MetricCard label="ROA" value={ratios?.returnOnAssets ? `${(Number(ratios.returnOnAssets) * 100).toFixed(2)}%` : "N/A"} />
                                <MetricCard label="Gross Margin" value={ratios?.grossProfitMargin ? `${(Number(ratios.grossProfitMargin) * 100).toFixed(2)}%` : "N/A"} />
                                <MetricCard label="Operating Margin" value={ratios?.operatingProfitMargin ? `${(Number(ratios.operatingProfitMargin) * 100).toFixed(2)}%` : "N/A"} />
                                <MetricCard label="Asset Turnover" value={ratios?.assetTurnover ? Number(ratios.assetTurnover).toFixed(2) : "N/A"} />
                            </div>
                            <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Margin & ROE Trend</div>
                                <RatiosChart data={ratiosHistory} />
                            </MagicCard>
                        </div>

                        {/* 2.5 Financial Performance */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-primary" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Financial Performance</h3>
                            </div>
                            <MagicCard className="p-8 bg-black/30 border-white/5">
                                <FinancialsChart data={financials || []} />
                            </MagicCard>
                        </div>

                        {/* 3. AI Intelligence Synthesis */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-primary" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Deep AI Synthesis</h3>
                            </div>
                            <MagicCard className="p-10 bg-gradient-to-br from-primary/5 to-transparent border-white/10 shadow-2xl overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <Sparkles className="w-24 h-24 text-primary" />
                                </div>
                                <div className="prose prose-invert prose-purple max-w-[76ch] text-[15px] leading-7 relative z-10">
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                        {data.aiSummary || "Initiating AI synthesis and cross-market modeling..."}
                                    </ReactMarkdown>
                                </div>
                            </MagicCard>
                        </div>

                        {/* 4. Premium Intelligence */}
                        <div className="space-y-6 relative">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-primary" />
                                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Premium Intelligence</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <MagicCard className="p-6 border-white/10 bg-white/[0.02] md:col-span-2">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Signal Engine</div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <div className="text-2xl font-black">{signalScore}/100</div>
                                        <div className={cn(
                                            "text-xs font-bold uppercase tracking-widest px-2 py-1 rounded-md border",
                                            signalScore >= 70 ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" :
                                                signalScore >= 55 ? "text-blue-400 border-blue-500/30 bg-blue-500/10" :
                                                    signalScore >= 45 ? "text-amber-400 border-amber-500/30 bg-amber-500/10" :
                                                        "text-rose-400 border-rose-500/30 bg-rose-500/10"
                                        )}>
                                            {signalLabel}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        {signalParts.map((part) => (
                                            <div key={part.label}>
                                                <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                                                    <span>{part.label}</span>
                                                    <span>{Math.round(part.score)}</span>
                                                </div>
                                                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-primary/70 to-emerald-400/70"
                                                        style={{ width: `${Math.max(0, Math.min(100, part.score))}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Scenario Engine</div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center justify-between">
                                            <span className="text-emerald-400 font-bold">Bull</span>
                                            <span>{getCurrencySymbol(profile.currency)}{bullTarget.toFixed(2)}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground font-bold">Base</span>
                                            <span>{getCurrencySymbol(profile.currency)}{baseTarget.toFixed(2)}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-rose-400 font-bold">Bear</span>
                                            <span>{getCurrencySymbol(profile.currency)}{bearTarget.toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 text-[11px] text-muted-foreground">
                                        Targets derived from 1Y volatility and regime range.
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Risk Triggers</div>
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        <div>Support break: {getCurrencySymbol(profile.currency)}{support.toFixed(2)}</div>
                                        <div>Resistance reclaim: {getCurrencySymbol(profile.currency)}{resistance.toFixed(2)}</div>
                                        <div>Volatility band: {getCurrencySymbol(profile.currency)}{lowerBand.toFixed(2)} – {getCurrencySymbol(profile.currency)}{upperBand.toFixed(2)}</div>
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Earnings Impact</div>
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        {lastEarnings.length > 0 ? lastEarnings.map((e: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span>{new Date(e.date).toLocaleDateString()}</span>
                                                <span>EPS {e.epsActual ?? "N/A"} / {e.epsEstimated ?? "N/A"}</span>
                                            </div>
                                        )) : <div>No recent earnings data.</div>}
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Catalyst Calendar</div>
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        <div>Next earnings: {upcomingEarnings ? new Date(upcomingEarnings.date).toLocaleDateString() : "N/A"}</div>
                                        <div>Recent news impact: {news?.length ? "Active" : "No recent items"}</div>
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02] md:col-span-2">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Peer Benchmark</div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                        {(data.peerBenchmarks || []).length ? data.peerBenchmarks.map((p: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between border border-white/5 rounded-lg px-3 py-2">
                                                <div className="font-bold">{p.symbol}</div>
                                                <div className="text-muted-foreground text-xs">
                                                    PE {p.pe ?? "N/A"} · PB {p.pb ?? "N/A"}
                                                </div>
                                            </div>
                                        )) : <div className="text-muted-foreground">Peer data unavailable.</div>}
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Thesis / Anti‑Thesis</div>
                                    <div className="space-y-3 text-sm">
                                        <div>
                                            <div className="text-emerald-400 font-bold mb-1">Thesis</div>
                                            <ul className="list-disc list-inside text-muted-foreground">
                                                {(thesisPoints.length ? thesisPoints : ["Insufficient signals for a strong thesis."]).map((t, i) => (
                                                    <li key={i}>{t}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <div className="text-rose-400 font-bold mb-1">Anti‑Thesis</div>
                                            <ul className="list-disc list-inside text-muted-foreground">
                                                {(antithesisPoints.length ? antithesisPoints : ["Downside signals are limited currently."]).map((t, i) => (
                                                    <li key={i}>{t}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Positioning & Flow</div>
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        <div className="text-xs font-bold uppercase tracking-widest text-white/80">Institutions</div>
                                        {(data.institutional || []).slice(0, 3).map((h: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span>{h.holder || "Holder"}</span>
                                                <span>{h.shares ? Number(h.shares).toLocaleString() : "N/A"}</span>
                                            </div>
                                        ))}
                                        <div className="pt-2 text-xs font-bold uppercase tracking-widest text-white/80">Insider</div>
                                        {(data.insider || []).slice(0, 3).map((t: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span>{t.name || "Insider"}</span>
                                                <span>{t.transactionType || "N/A"}</span>
                                            </div>
                                        ))}
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02]">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Volatility Map</div>
                                    <div className="space-y-2 text-sm text-muted-foreground">
                                        <div>1M vol (annualized): {(monthVol * 100).toFixed(1)}%</div>
                                        <div>ATR band: {getCurrencySymbol(profile.currency)}{lowerBand.toFixed(2)} – {getCurrencySymbol(profile.currency)}{upperBand.toFixed(2)}</div>
                                    </div>
                                </MagicCard>

                                <MagicCard className="p-6 border-white/10 bg-white/[0.02] md:col-span-2">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Analyst Targets & Ratings</div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                                        <div className="space-y-2">
                                            <div className="text-white/80 text-xs font-bold uppercase tracking-widest">Price Target</div>
                                            <div>High: {priceTarget?.targetHigh ? `${getCurrencySymbol(profile.currency)}${Number(priceTarget.targetHigh).toFixed(2)}` : "N/A"}</div>
                                            <div>Median: {priceTarget?.targetMedian ? `${getCurrencySymbol(profile.currency)}${Number(priceTarget.targetMedian).toFixed(2)}` : "N/A"}</div>
                                            <div>Low: {priceTarget?.targetLow ? `${getCurrencySymbol(profile.currency)}${Number(priceTarget.targetLow).toFixed(2)}` : "N/A"}</div>
                                            <div className="pt-2 text-xs text-muted-foreground">Upside vs current</div>
                                            {priceTarget?.targetMedian ? (() => {
                                                const current = price || 0;
                                                const target = Number(priceTarget.targetMedian);
                                                const gapPct = current ? ((target - current) / current) * 100 : 0;
                                                const clamped = Math.max(0, Math.min(100, 50 + gapPct));
                                                return (
                                                    <div className="mt-2">
                                                        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                                                            <div
                                                                className={`h-full ${gapPct >= 0 ? "bg-emerald-500" : "bg-rose-500"}`}
                                                                style={{ width: `${clamped}%` }}
                                                            />
                                                        </div>
                                                        <div className="mt-1 text-[11px]">
                                                            {gapPct >= 0 ? "+" : ""}{gapPct.toFixed(1)}% vs current
                                                        </div>
                                                    </div>
                                                );
                                            })() : (
                                                <div className="text-[11px] text-muted-foreground">No median target</div>
                                            )}
                                        </div>
                                        <div className="space-y-2">
                                            <div className="text-white/80 text-xs font-bold uppercase tracking-widest">Ratings</div>
                                            <div>Consensus: {ratings?.ratingRecommendation || "N/A"}</div>
                                            <div>Buy: {ratings?.ratingBuy ?? "N/A"} · Hold: {ratings?.ratingHold ?? "N/A"} · Sell: {ratings?.ratingSell ?? "N/A"}</div>
                                            <div>Score: {ratings?.ratingScore ?? "N/A"}</div>
                                        </div>
                                    </div>
                                </MagicCard>
                            </div>
                            <div className="mt-2 text-[11px] text-muted-foreground/60">
                                Backlog:
                                <span className="ml-2">Add blur paywall for non‑premium users.</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COL: Contextual Data (4 columns) */}
                    <div className="col-span-12 lg:col-span-4 space-y-10">
                        {/* About Company (Moved here) */}
                        <CompanyNarrative profile={{
                            companyName: profile.companyName,
                            symbol: profile.symbol,
                            description: profile.description,
                            sector: profile.sector,
                            industry: profile.industry,
                            country: profile.country,
                            ceo: profile.ceo,
                            website: profile.website || ""
                        }} />

                        {/* Sentiment */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Market Pulse</h3>
                            <AnalystCard
                                name="Contextual AI"
                                role="Sentiment Optimizer"
                                firm="Research Terminal"
                                content={`Current sentiment for ${profile.symbol} is heavily influenced by recent earnings and macroeconomic signals.`}
                                sentiment={data.bavest?.sentiment || "neutral"}
                                timestamp="Live"
                            />
                        </div>

                        {/* Financial History Summary */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-primary" />
                                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Financial Trends</h3>
                            </div>
                            <div className="h-[200px] glass rounded-2xl overflow-hidden p-4">
                                <FinancialsChart data={financials?.slice(-5) || []} />
                            </div>
                        </div>

                        <ReportTradingWidgets ticker={ticker} />

                        <div className="space-y-4" id="alerts-panel">
                            <StockAlertsPanel ticker={ticker} autoFetch={false} />
                        </div>

                        {/* News Feed */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Strategic Feed</h3>
                            <div className="space-y-3">
                                {news?.slice(0, 6).map((n: any, i: number) => (
                                    <a key={i} href={n.url} target="_blank" className="block p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-all group shadow-sm">
                                        <h4 className="text-xs font-bold line-clamp-2 group-hover:text-primary transition-colors">{n.title}</h4>
                                        <div className="flex justify-between mt-3 text-[9px] font-black uppercase text-muted-foreground/30 px-1">
                                            <span>{n.site}</span>
                                            <span>{n.publishedDate ? new Date(n.publishedDate).toLocaleDateString() : "N/A"}</span>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* AI Research Bot */}
            <AIChatbot ticker={ticker} companyName={profile.companyName} metrics={metrics} />
        </div>
    );
}

function MetricCard({ label, value, subValue }: { label: string, value: string, subValue?: string }) {
    return (
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col justify-between hover:bg-white/[0.04] transition-all group shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40 mb-3 group-hover:text-primary/40 transition-colors">{label}</div>
            <div>
                <div className="text-sm font-black text-white">{value}</div>
                {subValue && <div className="text-[10px] text-muted-foreground/60 font-bold mt-1 uppercase tracking-tighter">{subValue}</div>}
            </div>
        </div>
    );
}

function IdentityCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
            <div className="flex items-center gap-2 opacity-40">
                {icon}
                <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
            </div>
            <div className="text-xs font-black truncate">{value}</div>
        </div>
    );
}
