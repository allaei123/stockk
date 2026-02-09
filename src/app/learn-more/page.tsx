import Link from "next/link";
import { Header, Footer } from "@/components/landing/sections";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, ShieldCheck, LineChart, Newspaper } from "lucide-react";

const pillars = [
    {
        title: "Institutional-style Reports",
        description: "Ticker-level breakdowns with market structure, key metrics, and context-aware summaries.",
        icon: LineChart,
    },
    {
        title: "Risk-first Intelligence",
        description: "Bear/base/bull framing, risk triggers, and scenario mapping designed for fast decisions.",
        icon: ShieldCheck,
    },
    {
        title: "News and Signal Fusion",
        description: "Latest headlines merged with price action so narrative and chart behavior are visible together.",
        icon: Newspaper,
    },
];

export default function LearnMorePage() {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 pt-28 pb-20">
                <section className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-12 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold uppercase tracking-widest">
                            <Sparkles className="w-3.5 h-3.5" />
                            Product Overview
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight">
                            What You Get With EquityLens
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            A focused research workflow that turns raw market data into clear actions, with live charts,
                            company fundamentals, and AI-assisted analysis in one place.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        {pillars.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Card key={item.title} className="bg-background/50 border-white/10">
                                    <CardHeader>
                                        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                                            <Icon className="w-4 h-4 text-primary" />
                                        </div>
                                        <CardTitle className="text-xl">{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-base">
                                            {item.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-muted/20 p-8 md:p-10">
                        <h2 className="text-2xl font-bold mb-3">Typical Workflow</h2>
                        <p className="text-muted-foreground mb-6">
                            Search a ticker, review trajectory and key ratios, inspect narrative and news, then validate
                            your thesis with trend lines and custom chart levels.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/sign-up">
                                <Button size="lg">Start Free Trial</Button>
                            </Link>
                            <Link href="/dashboard">
                                <Button size="lg" variant="outline">Open Terminal</Button>
                            </Link>
                            <Link href="/">
                                <Button size="lg" variant="ghost">Back to Home</Button>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
