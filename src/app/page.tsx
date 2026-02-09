"use client";

import { Header, Footer } from "@/components/landing/sections";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FinancialTable } from "@/components/ui/financial-markets-table";
import { PricingSection } from "@/components/ui/pricing-section";
import { Sparkles, Zap } from "lucide-react";
import NeuralBackground from "@/components/ui/flow-field-background";
import { useLanguage } from "@/contexts/LanguageContext";
import { TradingViewHeatmapWidget } from "@/components/charts/TradingViewHeatmapWidget";

export default function LandingPage() {
  const { t } = useLanguage();

  const features = [
    {
      title: t("aiResearchReports"),
      description: t("aiResearchReportsDesc"),
    },
    {
      title: t("scenarioModeling"),
      description: t("scenarioModelingDesc"),
    },
    {
      title: t("newsImpactScores"),
      description: t("newsImpactScoresDesc"),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      <Header />

      <main className="flex-1">

        {/* Neural Hero Section */}
        <section className="relative w-full min-h-[800px] flex items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 z-0">
            <NeuralBackground
              color="#6366f1"
              speed={1.5}
              particleCount={800}
              trailOpacity={0.2}
            />
          </div>

          <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center space-y-8 pt-20">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white pb-2">
              {t("heroTitle")}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/sign-up">
                <Button size="lg" className="h-12 px-8 text-lg bg-white text-black hover:bg-gray-200 border-none">
                  {t("startFreeTrial")}
                </Button>
              </Link>
              <Link href="/learn-more">
                <Button variant="outline" size="lg" className="h-12 px-8 text-lg border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white">
                  {t("learnMore")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Gradient Overlay for smooth transition to next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
        </section>

        {/* Market Pulse Section */}
        <section className="py-12 bg-background border-y border-border/40">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold tracking-tight">Market Pulse</h2>
              <p className="text-muted-foreground">Load live indices when you need them.</p>
            </div>
            <FinancialTable autoFetch={false} />
          </div>
        </section>

        {/* Heatmap Section */}
        <section className="py-14 bg-background border-b border-border/40">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold tracking-tight">Market Heatmap</h2>
              <p className="text-muted-foreground">Sector-level snapshot of S&P 500 performance.</p>
            </div>
            <TradingViewHeatmapWidget />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/20 border-y border-border/40">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Why Trusted Investors Choose Us</h2>
              <p className="text-muted-foreground">Built for clarity in a chaotic market.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <Card key={i} className="border border-white/10 shadow-lg hover:shadow-xl transition-shadow bg-background/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <PricingSection tiers={[
          {
            name: "Trial",
            price: {
              monthly: 0,
              yearly: 0,
            },
            description: "Explore the platform risk-free",
            icon: (
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 blur-2xl rounded-full" />
                <Sparkles className="w-7 h-7 relative z-10 text-blue-500 animate-[pulse_3s_ease-in-out_infinite]" />
              </div>
            ),
            features: [
              { name: "Real-time FMP Data", description: "Access live stock quotes", included: true },
              { name: "Basic Reports", description: "View company profiles", included: true },
              { name: "News Feed", description: "Latest market news", included: true },
              { name: "AI Insights", description: "Advanced analysis", included: false },
            ],
            badge: "Free 7 Days"
          },
          {
            name: "Pro",
            price: {
              monthly: 29,
              yearly: 290,
            },
            description: "For serious investors",
            highlight: true,
            badge: "Most Popular",
            icon: (
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/30 to-red-500/30 blur-2xl rounded-full" />
                <Zap className="w-7 h-7 relative z-10 text-orange-500 animate-[float_3s_ease-in-out_infinite]" />
              </div>
            ),
            features: [
              { name: "Everything in Trial", description: "All basic features", included: true },
              { name: "AI Executive Summaries", description: "Generated investment thesis", included: true },
              { name: "Risk Analysis", description: "Deep dive into downsides", included: true },
              { name: "Unlimited Reports", description: "No daily limits", included: true },
            ],
          }
        ]} />
      </main>
      <Footer />
    </div>
  );
}
