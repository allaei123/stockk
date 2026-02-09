import { Header, Footer } from "@/components/landing/sections";
import { APP_CONFIG } from "@/lib/config";

export default function PrivacyPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
            <Header />
            <main className="flex-1 pt-28 pb-20">
                <section className="container mx-auto px-4 max-w-4xl space-y-10">
                    <div className="space-y-2">
                        <h1 className="text-3xl md:text-4xl font-black">Privacy Policy</h1>
                        <p className="text-sm text-muted-foreground">
                            Effective date: February 9, 2026
                        </p>
                    </div>

                    <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
                        <p>
                            This Privacy Policy describes how {APP_CONFIG.name} collects, uses, and shares information
                            when you use the Service.
                        </p>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
                            <p>
                                We collect information you provide directly, such as account details and contact
                                information, and information generated through your use of the Service, such as usage
                                logs and device data.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">2. How We Use Information</h2>
                            <p>
                                We use information to provide, maintain, and improve the Service, to secure accounts,
                                to communicate with you, and to comply with legal obligations.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">3. Sharing</h2>
                            <p>
                                We may share information with service providers who help operate the Service, with
                                authorities when required by law, and with your consent. We do not sell personal data.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">4. Data Retention</h2>
                            <p>
                                We retain information as long as necessary to provide the Service and comply with legal
                                obligations. You may request deletion of your account data.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">5. Security</h2>
                            <p>
                                We use reasonable technical and organizational measures to protect information. No
                                system is completely secure, and we cannot guarantee absolute security.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">6. Your Choices</h2>
                            <p>
                                You may update account information and preferences through your account settings.
                                You may opt out of non-essential communications at any time.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">7. International Users</h2>
                            <p>
                                If you access the Service from outside your country, you understand that data may be
                                processed in jurisdictions with different data protection laws.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">8. Changes</h2>
                            <p>
                                We may update this Privacy Policy. The effective date above will be revised when changes
                                are posted.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-base font-bold text-white">9. Contact</h2>
                            <p>
                                If you have questions about this Privacy Policy, contact us at hello@equitylens.ai.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
