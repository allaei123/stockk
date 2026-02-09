import { Header, Footer } from "@/components/landing/sections";
import { APP_CONFIG } from "@/lib/config";

export default function DisclaimerPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 pt-28 pb-20">
                <section className="container mx-auto px-4 max-w-4xl space-y-10">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-black">Disclaimer</h1>
                        <p className="text-sm text-muted-foreground">
                            Effective date: February 9, 2026
                        </p>
                    </div>

                    <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
                        <p>
                            {APP_CONFIG.name} provides market data, analytics, and AI-generated summaries for
                            informational purposes only. This content does not constitute investment, legal, tax, or
                            accounting advice and should not be relied on as such.
                        </p>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">No Recommendation</h2>
                            <p>
                                Nothing on the Service is a solicitation, recommendation, endorsement, or offer to buy
                                or sell any security or financial instrument.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">Data Accuracy</h2>
                            <p>
                                We strive to provide accurate and timely information, but data may be delayed, incomplete,
                                or inaccurate. We do not guarantee the accuracy or completeness of any information.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">No Guarantees</h2>
                            <p>
                                Past performance is not indicative of future results. Any projections or scenarios are
                                illustrative only.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">Third-Party Content</h2>
                            <p>
                                The Service may include third-party content or links. We are not responsible for third-party
                                content, availability, or practices.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">Use at Your Own Risk</h2>
                            <p>
                                You are solely responsible for your investment decisions and for evaluating the risks of
                                any transaction.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">Contact</h2>
                            <p>
                                If you have questions about this Disclaimer, contact hello@equitylens.ai.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
