"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { APP_CONFIG } from "@/lib/config";
import { useLanguage } from "@/contexts/LanguageContext";

export function Header() {
    const { t } = useLanguage();
    
    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
            <div className="container relative mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="font-bold text-xl tracking-tight">
                    {APP_CONFIG.name}
                </Link>
                <SignedIn>
                    <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
                        <Link href="/dashboard">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="relative overflow-hidden group border border-transparent hover:border-indigo-400/40"
                            >
                                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute -inset-6 blur-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(129,140,248,0.45),transparent_65%)]" />
                                </span>
                                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute -left-1/2 top-0 h-full w-[200%] bg-[linear-gradient(110deg,transparent,rgba(99,102,241,0.20),transparent)] translate-x-[-30%] group-hover:translate-x-[30%] transition-transform duration-500" />
                                </span>
                                <span className="relative z-10">Dashboard</span>
                            </Button>
                        </Link>
                    </div>
                </SignedIn>
                <nav className="flex items-center gap-4">
                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="ghost" size="sm">Sign In</Button>
                        </SignInButton>
                        <Link href="/sign-up">
                            <Button size="sm" className="hidden sm:flex">Get Started</Button>
                        </Link>
                    </SignedOut>
                    <SignedIn>
                        <Link href="/learn-more#faq">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="relative overflow-hidden group border border-transparent hover:border-indigo-400/40"
                            >
                                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute -inset-6 blur-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(129,140,248,0.45),transparent_65%)]" />
                                </span>
                                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute -left-1/2 top-0 h-full w-[200%] bg-[linear-gradient(110deg,transparent,rgba(99,102,241,0.20),transparent)] translate-x-[-30%] group-hover:translate-x-[30%] transition-transform duration-500" />
                                </span>
                                <span className="relative z-10">FAQ</span>
                            </Button>
                        </Link>
                        <Link href="mailto:hello@equitylens.ai">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="relative overflow-hidden group border border-transparent hover:border-indigo-400/40"
                            >
                                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute -inset-6 blur-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(129,140,248,0.45),transparent_65%)]" />
                                </span>
                                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute -left-1/2 top-0 h-full w-[200%] bg-[linear-gradient(110deg,transparent,rgba(99,102,241,0.20),transparent)] translate-x-[-30%] group-hover:translate-x-[30%] transition-transform duration-500" />
                                </span>
                                <span className="relative z-10">Support</span>
                            </Button>
                        </Link>
                        <UserButton />
                    </SignedIn>
                </nav>
            </div>
        </header>
    );
}

export function Hero() {
    const { t } = useLanguage();
    
    return (
        <section className="pt-32 pb-20 px-4 text-center">
            <div className="container mx-auto max-w-4xl space-y-8">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent pb-2">
                    {t("heroTitle")}
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    {t("heroSubtitle")}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <Link href="/sign-up">
                        <Button size="lg" className="h-12 px-8 text-lg">
                            {t("startFreeTrial")}
                        </Button>
                    </Link>
                    <Link href="/learn-more">
                        <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
                            {t("learnMore")}
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}


export function Footer() {
    const { t } = useLanguage();
    
    return (
        <footer className="border-t bg-muted/20">
            <div className="container mx-auto px-4 py-14">
                <div className="grid gap-10 md:grid-cols-4">
                    <div className="space-y-3">
                        <div className="text-lg font-bold tracking-tight text-white">{APP_CONFIG.name}</div>
                        <p className="text-sm text-muted-foreground">
                            Institutional-grade equity intelligence built for decisive investors.
                        </p>
                        <div className="text-xs text-muted-foreground/70">
                            hello@equitylens.ai
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Product</div>
                        <div className="flex flex-col gap-2 text-sm">
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/dashboard">Dashboard</Link>
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/learn-more">Learn More</Link>
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/sign-up">Start Free Trial</Link>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Resources</div>
                        <div className="flex flex-col gap-2 text-sm">
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/learn-more#faq">FAQ</Link>
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/market-demo">Market Demo</Link>
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="mailto:hello@equitylens.ai">Support</Link>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Legal</div>
                        <div className="flex flex-col gap-2 text-sm">
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/legal/terms">Terms of Use</Link>
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/legal/privacy">Privacy Policy</Link>
                            <Link className="text-muted-foreground hover:text-white transition-colors" href="/legal/disclaimer">Disclaimer</Link>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-muted-foreground/70">
                    <div>&copy; {new Date().getFullYear()} {APP_CONFIG.name}. All rights reserved.</div>
                    <div>Created by Antigravity.</div>
                </div>
            </div>
        </footer>
    );
}

export const content = {
    title: "Why Trusted Investors Choose Us",
    description: "Built for clarity in a chaotic market.",
    fee: "Fee",
    pricing: "Simple, transparent pricing",
};
