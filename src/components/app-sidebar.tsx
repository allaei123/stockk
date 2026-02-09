"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
    Search,
    Eye,
    Sparkles,
    History,
    LogOut,
    Bot,
    TrendingUp,
    Bell
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function AppSidebar() {
    const { t } = useLanguage();
    const pathname = usePathname();

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
    return (
        <aside className="w-56 border-r border-white/5 bg-[#030303] hidden md:flex flex-col h-screen fixed left-0 top-0 z-40">
            {/* Logo Area */}
            <div className="h-16 flex items-center px-6">
                <Link href="/dashboard" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded bg-white/5 border border-white/10 overflow-hidden shadow-lg shadow-black/30">
                        <Image
                            src="/brand/equitylens.png"
                            alt="EquityLens"
                            width={32}
                            height={32}
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                    <span className="font-bold text-lg tracking-tight text-white group-hover:text-primary transition-colors">EquityLens</span>
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8 no-scrollbar">
                {/* Terminal Section */}
                <div className="space-y-4">
                    <h3 className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">{t("terminal")}</h3>
                    <nav className="space-y-1">
                        <SidebarLink href="/dashboard" icon={<Search className="w-4 h-4" />} label={t("searchHub")} active={isActive("/dashboard")} />
                        <SidebarLink href="/watchlist" icon={<Eye className="w-4 h-4" />} label={t("watchlist")} active={isActive("/watchlist")} />
                        <SidebarLink href="/alerts" icon={<Bell className="w-4 h-4" />} label="Alerts" active={isActive("/alerts")} />
                        <SidebarLink href="/recent" icon={<History className="w-4 h-4" />} label={t("recentResearch")} active={isActive("/recent")} />
                    </nav>
                </div>

                {/* Intelligence Section */}
                <div className="space-y-4">
                    <h3 className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-50">{t("intelligence")}</h3>
                    <nav className="space-y-1">
                        <SidebarLink href="/intelligence" icon={<Sparkles className="w-4 h-4" />} label={t("intelligenceHub")} active={isActive("/intelligence")} />
                        <SidebarLink href="/intelligence/predictions" icon={<TrendingUp className="w-4 h-4" />} label={t("aiPredictions")} active={isActive("/intelligence/predictions")} />
                        <SidebarLink href="/intelligence/agents" icon={<Bot className="w-4 h-4" />} label={t("customAgents")} active={isActive("/intelligence/agents")} />
                    </nav>
                </div>
            </div>

            {/* User Area Footer */}
            <div className="p-4 border-t border-white/5 bg-white/[0.01]">
                <div className="flex items-center justify-between group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-all">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-primary font-bold">{t("researchPlan")}</span>
                        <span className="text-[9px] text-muted-foreground">{t("proLicenseActive")}</span>
                    </div>
                    <LogOut className="w-3 h-3 text-muted-foreground group-hover:text-white transition-colors" />
                </div>
            </div>
        </aside>
    );
}

function SidebarLink({ href, icon, label, active = false }: { href: string; icon: React.ReactNode; label: string; active?: boolean }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all group ${active
                ? "bg-white/5 text-white ring-1 ring-white/5 shadow-inner"
                : "text-muted-foreground hover:bg-white/[0.03] hover:text-white"
                }`}
        >
            <span className={`${active ? "text-primary" : "text-muted-foreground group-hover:text-primary"} transition-colors`}>
                {icon}
            </span>
            <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">{label}</span>
        </Link>
    );
}
