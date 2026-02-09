"use client";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, ThumbsUp, Share2 } from "lucide-react";

type AnalystProps = {
    name: string;
    role: string;
    firm: string;
    content: string;
    sentiment: "bullish" | "bearish" | "neutral";
    timestamp: string;
    avatar?: string;
};

export function AnalystCard({ name, role, firm, content, sentiment, timestamp, avatar }: AnalystProps) {
    const sentimentColor =
        sentiment === "bullish" ? "text-emerald-400 bg-emerald-500/10" :
            sentiment === "bearish" ? "text-rose-400 bg-rose-500/10" :
                "text-amber-400 bg-amber-500/10";

    return (
        <div className="p-5 glass rounded-xl space-y-4 hover:bg-white/[0.04] transition-all group">
            <div className="flex justify-between items-start">
                <div className="flex gap-3">
                    <Avatar className="w-10 h-10 border border-white/10">
                        <AvatarImage src={avatar} />
                        <AvatarFallback className="bg-muted text-[10px]">{name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h4 className="text-sm font-bold tracking-tight">{name}</h4>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{role} @ {firm}</p>
                    </div>
                </div>
                <span className="text-[10px] text-muted-foreground/50">{timestamp}</span>
            </div>

            <p className="text-xs text-muted-foreground/90 leading-relaxed italic">
                "{content}"
            </p>

            <div className="flex items-center justify-between pt-2">
                <div className="flex gap-4">
                    <button className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors">
                        <ThumbsUp className="w-3 h-3" /> 124
                    </button>
                    <button className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors">
                        <MessageSquare className="w-3 h-3" /> 28
                    </button>
                </div>
                <Badge variant="outline" className={`text-[9px] uppercase tracking-widest px-2 py-0 border-none ${sentimentColor}`}>
                    {sentiment}
                </Badge>
            </div>
        </div>
    );
}
