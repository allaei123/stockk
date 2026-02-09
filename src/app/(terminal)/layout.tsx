"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { UserButton, SignedIn } from "@clerk/nextjs";
import { BackButton } from "@/components/ui/BackButton";
import { StockSearch } from "@/components/ui/StockSearch";
import { useLanguage } from "@/contexts/LanguageContext";

function TerminalLayoutContent({ children }: { children: React.ReactNode }) {
    const { t } = useLanguage();

    return (
        <div className="flex min-h-screen bg-black">
            <AppSidebar />

            <div className="w-56 hidden md:block" /> {/* Spacer for fixed sidebar (w-56 matches sidebar) */}

            <main className="flex-1 flex flex-col min-h-screen relative">
                {/* Unified Header */}
                <header className="relative h-16 border-b border-white/5 flex items-center px-8 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
                    <div className="flex items-center gap-6 z-10">
                        <BackButton />
                    </div>

                    <div className="absolute left-1/2 -translate-x-1/2 w-full max-w-[640px] px-4 md:px-0 pointer-events-none">
                        <div className="pointer-events-auto">
                            <StockSearch />
                        </div>
                    </div>

                    <div className="ml-auto flex items-center gap-6 z-10">
                        <div className="hidden lg:flex items-center gap-2 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg ring-1 ring-emerald-500/20">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            {t("aiEngineOnline")}
                        </div>
                        <SignedIn>
                            <UserButton
                                appearance={{
                                    elements: {
                                        userButtonAvatarBox: "h-9 w-9 ring-2 ring-primary/20 hover:ring-primary/50 transition-all shadow-lg"
                                    }
                                }}
                                afterSignOutUrl="/"
                            />
                        </SignedIn>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}

export default function TerminalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <TerminalLayoutContent>{children}</TerminalLayoutContent>
    );
}
