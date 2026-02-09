import { Header, Footer } from "@/components/landing/sections";
import { APP_CONFIG } from "@/lib/config";

export default function TermsPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 pt-28 pb-20">
                <section className="container mx-auto px-4 max-w-4xl space-y-10">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-black">Terms of Use</h1>
                        <p className="text-sm text-muted-foreground">
                            Effective date: February 9, 2026
                        </p>
                    </div>

                    <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
                        <p>
                            These Terms of Use (\"Terms\") govern your access to and use of {APP_CONFIG.name}
                            and related services (the \"Service\"). By accessing or using the Service, you agree
                            to these Terms. If you do not agree, do not use the Service.
                        </p>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">1. Eligibility</h2>
                            <p>
                                You must be at least 18 years old and able to form a binding contract to use the Service.
                                If you use the Service on behalf of an organization, you represent that you have authority
                                to bind that organization to these Terms.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">2. No Investment Advice</h2>
                            <p>
                                The Service provides informational and analytical content for educational purposes only.
                                It is not investment advice, a recommendation, or an offer to buy or sell any security.
                                You are solely responsible for your investment decisions.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">3. Accounts and Security</h2>
                            <p>
                                You are responsible for maintaining the confidentiality of your account credentials and
                                for all activity under your account. Notify us immediately of any unauthorized use.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">4. Acceptable Use</h2>
                            <p>
                                You agree not to misuse the Service, including attempting to access non-public areas,
                                interfere with normal operation, or violate applicable laws and regulations.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">5. Intellectual Property</h2>
                            <p>
                                The Service and its content are owned by {APP_CONFIG.name} or its licensors and are
                                protected by applicable intellectual property laws. You may not copy, distribute, or
                                create derivative works except as explicitly permitted.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">6. Third-Party Services</h2>
                            <p>
                                The Service may include content or links from third parties. We are not responsible for
                                third-party content, accuracy, or practices. Use at your own risk.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">7. Disclaimers</h2>
                            <p>
                                The Service is provided \"as is\" and \"as available\" without warranties of any kind.
                                We do not warrant that the Service will be uninterrupted, accurate, or error-free.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">8. Limitation of Liability</h2>
                            <p>
                                To the maximum extent permitted by law, {APP_CONFIG.name} will not be liable for any
                                indirect, incidental, special, consequential, or punitive damages, or any loss of profits
                                or data, arising out of or related to your use of the Service.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">9. Changes to the Service or Terms</h2>
                            <p>
                                We may modify or discontinue the Service at any time, and we may update these Terms.
                                If we make material changes, we will update the effective date above.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">10. Contact</h2>
                            <p>
                                For questions about these Terms, contact us at hello@equitylens.ai.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
