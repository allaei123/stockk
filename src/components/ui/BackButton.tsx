"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function BackButton() {
    const router = useRouter();

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="group flex items-center gap-2 px-3 h-8 hover:bg-white/5 text-muted-foreground hover:text-white transition-all rounded-lg border border-transparent hover:border-white/10"
        >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Back</span>
        </Button>
    );
}
