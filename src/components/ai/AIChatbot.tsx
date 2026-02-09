"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Bot, User, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
    role: "user" | "assistant";
    content: string;
}

interface AIChatbotProps {
    ticker: string;
    companyName: string;
    metrics?: unknown;
}

export function AIChatbot({ ticker, companyName, metrics }: AIChatbotProps) {
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: `Hello! I'm the **${companyName}** Intelligence Bot. Ask me anything about their financials, risks, or market position.` }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const endRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!isOpen) return;
        endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages, isLoading, isOpen]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages(prev => [...prev, userMessage]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: input,
                    ticker: ticker,
                    context: `Company: ${companyName} (${ticker})`,
                    metrics: metrics
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Chat failed");
            }

            const data = await response.json();
            setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "I encountered an error processing your request.";
            setMessages(prev => [...prev, { role: "assistant", content: `**Error:** ${message}` }]);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <Button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 h-14 w-14 rounded-full bg-primary shadow-2xl shadow-primary/40 hover:scale-110 active:scale-95 transition-all animate-bounce-slow"
            >
                <Bot className="w-6 h-6 text-white" />
            </Button>
        );
    }

    return (
        <div className="fixed bottom-8 right-8 w-96 h-[460px] bg-black border border-white/10 rounded-2xl shadow-3xl flex flex-col z-[100] animate-in slide-in-from-bottom-5 duration-300">
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-primary/20">
                        <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-white leading-none">${ticker} Research Bot</div>
                        <div className="text-[10px] text-emerald-500 font-bold tracking-tighter">AI Online</div>
                    </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="hover:bg-white/5 h-8 w-8 p-0">
                    <X className="w-4 h-4 text-muted-foreground" />
                </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                <div className="flex flex-col gap-4">
                    {messages.map((m, i) => (
                        <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === "user" ? "bg-white/10" : "bg-primary/20"}`}>
                                {m.role === "user" ? <User className="w-3 h-3 text-white" /> : <Bot className="w-3 h-3 text-primary" />}
                            </div>
                            <div className={`max-w-[80%] p-3 rounded-xl text-xs leading-relaxed ${m.role === "user" ? "bg-primary/10 text-white border border-primary/20" : "bg-white/5 text-muted-foreground border border-white/5"}`}>
                                <div className="prose prose-invert prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:p-2 prose-pre:rounded-lg max-w-none">
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                        {m.content}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex gap-3">
                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                                <Bot className="w-3 h-3 text-primary" />
                            </div>
                            <div className="flex gap-1 items-center p-3 rounded-xl bg-white/5 border border-white/5">
                                <div className="w-1 h-1 bg-muted-foreground/40 rounded-full animate-bounce" />
                                <div className="w-1 h-1 bg-muted-foreground/40 rounded-full animate-bounce delay-75" />
                                <div className="w-1 h-1 bg-muted-foreground/40 rounded-full animate-bounce delay-150" />
                            </div>
                        </div>
                    )}
                    <div ref={endRef} />
                </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-white/[0.01]">
                <div className="relative">
                    <Input
                        placeholder="Ask about revenue, risks..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="bg-white/5 border-white/10 h-10 pr-10 text-xs rounded-xl focus-visible:ring-primary/20"
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button
                        size="sm"
                        onClick={handleSend}
                        className="absolute right-1 top-1 h-8 w-8 p-0 bg-primary hover:bg-primary/90 text-white rounded-lg"
                    >
                        <Send className="w-3 h-3" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
