"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Command, ArrowRight, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function StockSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [isNavigating, setIsNavigating] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.trim()) {
                handleSearch(query);
            } else {
                setResults([]);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [query]);

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        // Command+K shortcut
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                inputRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleSearch = async (searchTerm: string) => {
        setIsLoading(true);
        try {
            const res = await fetch(`/api/search?q=${encodeURIComponent(searchTerm)}`);
            const data = await res.json();
            setResults(data.quotes || []);
            setIsOpen(true);
        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelect = (symbol: string) => {
        setIsNavigating(true);
        setIsOpen(false);
        setQuery("");
        router.push(`/report/${symbol}`);

        // Safety timeout to reset navigating state if something goes wrong
        setTimeout(() => setIsNavigating(false), 5000);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === "Enter" && selectedIndex >= 0) {
            handleSelect(results[selectedIndex].symbol);
        } else if (e.key === "Escape") {
            setIsOpen(false);
        }
    };

    return (
        <div ref={containerRef} className="relative w-full max-w-sm group">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search stocks... (e.g. THYAO.IS, TSLA)"
                    className="w-full h-10 pl-10 pr-10 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all placeholder:text-muted-foreground/40 font-medium"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                        setSelectedIndex(-1);
                    }}
                    onFocus={() => query.trim() && setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                    {isLoading ? (
                        <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />
                    ) : query ? (
                        <button
                            onClick={() => {
                                setQuery("");
                                setResults([]);
                                setIsOpen(false);
                            }}
                            className="p-1 hover:bg-white/10 rounded-md transition-colors"
                        >
                            <X className="w-3 h-3 text-muted-foreground hover:text-white" />
                        </button>
                    ) : (
                        <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-50">
                            <span className="text-xs">⌘</span>K
                        </kbd>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {isOpen && results.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.99 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute top-full left-0 right-0 mt-2 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[100]"
                    >
                        <div className="p-2 max-h-[400px] overflow-y-auto">
                            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">
                                Suggestions
                            </div>
                            <div className="space-y-0.5">
                                {results.map((result, index) => (
                                    <button
                                        key={result.symbol}
                                        onClick={() => handleSelect(result.symbol)}
                                        onMouseEnter={() => setSelectedIndex(index)}
                                        className={cn(
                                            "w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all text-left group/item",
                                            selectedIndex === index ? "bg-white/10" : "hover:bg-white/5"
                                        )}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className={cn(
                                                "w-9 h-9 rounded-lg flex items-center justify-center font-bold text-[10px] transition-all border shrink-0",
                                                selectedIndex === index
                                                    ? "bg-primary/20 border-primary/40 text-primary shadow-[0_0_15px_rgba(var(--primary),0.2)]"
                                                    : "bg-white/5 border-white/10 text-muted-foreground"
                                            )}>
                                                {result.symbol.split('.')[0].slice(0, 3)}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-bold text-sm text-white truncate">{result.symbol}</span>
                                                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-muted-foreground font-bold tracking-tighter shrink-0">
                                                        {result.exchange}
                                                    </span>
                                                </div>
                                                <div className="text-[11px] text-muted-foreground truncate leading-tight">
                                                    {result.name}
                                                </div>
                                            </div>
                                        </div>
                                        <ArrowRight className={cn(
                                            "w-4 h-4 text-primary transition-all shrink-0",
                                            selectedIndex === index ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                                        )} />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p-3 bg-white/5 border-t border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-4 text-[9px] text-muted-foreground font-bold uppercase tracking-wider">
                                <span className="flex items-center gap-1.5"><kbd className="bg-white/10 px-1 rounded">↵</kbd> Select</span>
                                <span className="flex items-center gap-1.5"><kbd className="bg-white/10 px-1 rounded">↑↓</kbd> Navigate</span>
                            </div>
                            <div className="text-[9px] text-primary/80 font-black italic tracking-widest uppercase">
                                Yahoo Finance
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Global Navigation Overlay */}
            <AnimatePresence>
                {isNavigating && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000] flex items-center justify-center flex-col gap-4"
                    >
                        <div className="relative">
                            <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                            <Search className="absolute inset-0 m-auto w-6 h-6 text-primary animate-pulse" />
                        </div>
                        <div className="text-sm font-bold tracking-[0.2em] text-white uppercase animate-pulse">
                            Initiating AI Research
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
