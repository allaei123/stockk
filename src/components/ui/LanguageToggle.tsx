"use client";

import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageToggle() {
    const { language } = useLanguage();

    return (
        <Button
            variant="ghost"
            className="h-9 px-3 gap-2 text-xs font-bold uppercase tracking-widest hover:bg-white/10 border border-white/10"
            disabled
        >
            <Globe className="w-3.5 h-3.5" />
            {language.toUpperCase()}
        </Button>
    );
}
