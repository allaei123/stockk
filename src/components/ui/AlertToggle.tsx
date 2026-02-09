"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AlertToggle() {
    const goToAlerts = () => {
        const el = document.getElementById("alerts-panel");
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <Button
            onClick={goToAlerts}
            variant="ghost"
            size="sm"
            className="h-10 w-10 p-0 rounded-xl transition-all duration-300 bg-white/5 text-muted-foreground/40 hover:bg-white/10 border-white/5"
            title="Add alert"
        >
            <Bell className="w-5 h-5 transition-transform duration-300" />
        </Button>
    );
}
