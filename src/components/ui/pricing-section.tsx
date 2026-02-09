"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRightIcon, CheckIcon } from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"
import { Sparkles, Zap, ArrowDownToDot, BarChart3, LineChart } from "lucide-react"

interface Feature {
    name: string
    description: string
    included: boolean
}

interface PricingTier {
    name: string
    price: {
        monthly: number
        yearly: number
    }
    description: string
    features: Feature[]
    highlight?: boolean
    badge?: string
    icon: React.ReactNode
}

interface PricingSectionProps {
    tiers: PricingTier[]
    className?: string
}

function PricingSection({ tiers, className }: PricingSectionProps) {
    const [isYearly, setIsYearly] = useState(false)

    const buttonStyles = {
        default: cn(
            "h-12 bg-background",
            "hover:bg-accent",
            "text-foreground",
            "border border-border",
            "hover:border-primary/50",
            "shadow-sm hover:shadow-md",
            "text-sm font-medium",
        ),
        highlight: cn(
            "h-12 bg-primary",
            "hover:bg-primary/90",
            "text-primary-foreground",
            "shadow-[0_1px_15px_rgba(0,0,0,0.1)]",
            "hover:shadow-[0_1px_20px_rgba(0,0,0,0.15)]",
            "font-semibold text-base",
        ),
    }

    const badgeStyles = cn(
        "px-4 py-1.5 text-sm font-medium",
        "bg-primary",
        "text-primary-foreground",
        "border-none shadow-lg",
    )

    return (
        <section
            className={cn(
                "relative bg-background text-foreground",
                "py-12 px-4 md:py-24 lg:py-32",
                "overflow-hidden",
                className,
            )}
        >
            <div className="w-full max-w-5xl mx-auto">
                <div className="flex flex-col items-center gap-4 mb-12">
                    <h2 className="text-3xl font-bold text-foreground">
                        Simple, transparent pricing
                    </h2>
                    <div className="inline-flex items-center p-1.5 bg-muted/50 rounded-full border border-border shadow-sm">
                        {["Monthly", "Yearly"].map((period) => (
                            <button
                                key={period}
                                onClick={() => setIsYearly(period === "Yearly")}
                                className={cn(
                                    "px-8 py-2.5 text-sm font-medium rounded-full transition-all duration-300",
                                    (period === "Yearly") === isYearly
                                        ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                                        : "text-muted-foreground hover:text-foreground",
                                )}
                            >
                                {period}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={cn(
                                "relative group backdrop-blur-sm",
                                "rounded-3xl transition-all duration-300",
                                "flex flex-col",
                                tier.highlight
                                    ? "bg-card/50 border-primary/50 shadow-xl"
                                    : "bg-card border-border shadow-md",
                                "border",
                                "hover:translate-y-0 hover:shadow-lg hover:border-primary/30",
                            )}
                        >
                            {tier.badge && tier.highlight && (
                                <div className="absolute -top-4 left-6">
                                    <Badge className={badgeStyles}>{tier.badge}</Badge>
                                </div>
                            )}

                            <div className="p-8 flex-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div
                                        className={cn(
                                            "p-3 rounded-xl",
                                            tier.highlight
                                                ? "bg-primary/10 text-primary"
                                                : "bg-muted text-muted-foreground",
                                        )}
                                    >
                                        {tier.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground">
                                        {tier.name}
                                    </h3>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-bold text-foreground">
                                            ${isYearly ? tier.price.yearly : tier.price.monthly}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            /{isYearly ? "year" : "month"}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {tier.description}
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {tier.features.map((feature) => (
                                        <div key={feature.name} className="flex gap-4">
                                            <div
                                                className={cn(
                                                    "mt-1 p-0.5 rounded-full transition-colors duration-200",
                                                    feature.included
                                                        ? "text-primary"
                                                        : "text-muted-foreground/30",
                                                )}
                                            >
                                                <CheckIcon className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-foreground">
                                                    {feature.name}
                                                </div>
                                                <div className="text-sm text-muted-foreground">
                                                    {feature.description}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 pt-0 mt-auto">
                                <Button
                                    className={cn(
                                        "w-full relative transition-all duration-300",
                                        tier.highlight
                                            ? buttonStyles.highlight
                                            : buttonStyles.default,
                                    )}
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {tier.highlight ? (
                                            <>
                                                Buy now
                                                <ArrowRightIcon className="w-4 h-4" />
                                            </>
                                        ) : (
                                            <>
                                                Get started
                                                <ArrowRightIcon className="w-4 h-4" />
                                            </>
                                        )}
                                    </span>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

// Exporting Demo Component as well for easy integration
export const defaultTiers = [
    {
        name: "Starter",
        price: {
            monthly: 15,
            yearly: 144,
        },
        description: "Perfect for individuals and small projects",
        icon: (
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/30 to-gray-500/30 blur-2xl rounded-full" />
                <Zap className="w-7 h-7 relative z-10 text-gray-500 dark:text-gray-400 animate-[float_3s_ease-in-out_infinite]" />
            </div>
        ),
        features: [
            {
                name: "Basic Analytics",
                description: "Track essential metrics and user behavior",
                included: true,
            },
            {
                name: "5 Team Members",
                description: "Collaborate with a small team",
                included: true,
            },
            {
                name: "Basic Support",
                description: "Email support with 24h response time",
                included: true,
            },
            {
                name: "API Access",
                description: "Limited API access for basic integrations",
                included: false,
            },
        ],
    },
    {
        name: "Pro",
        price: {
            monthly: 49,
            yearly: 470,
        },
        description: "Ideal for growing teams and businesses",
        highlight: true,
        badge: "Most Popular",
        icon: (
            <div className="relative">
                <ArrowDownToDot className="w-7 h-7 relative z-10" />
            </div>
        ),
        features: [
            {
                name: "Advanced Analytics",
                description: "Deep insights and custom reports",
                included: true,
            },
            {
                name: "Unlimited Team Members",
                description: "Scale your team without limits",
                included: true,
            },
            {
                name: "Priority Support",
                description: "24/7 priority email and chat support",
                included: true,
            },
            {
                name: "Full API Access",
                description: "Complete API access with higher rate limits",
                included: true,
            },
        ],
    },
]

export { PricingSection }
