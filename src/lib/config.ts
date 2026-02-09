export const APP_CONFIG = {
    name: "EquityLens",
    description: "Institutional-grade AI stock research for everyone.",
    copy: {
        hero: {
            title: "Stop Guessing. Start Knowing.",
            subtitle: "Get institutional-grade stock research in seconds. No jargon, just clear AI-powered insights, risks, and scenarios.",
            cta: "Start 7-Day Free Trial",
        },
        features: [
            {
                title: "AI Research Reports",
                description: "Instant comprehensive reports covering deep fundamentals, latest news, and risk factors.",
            },
            {
                title: "Scenario Modeling",
                description: "Bull, Base, and Bear cases generated instantly based on real-time data.",
            },
            {
                title: "News Impact Scores",
                description: "Understand exactly how specific news events impact stock price and sentiment.",
            },
        ],
    },
    pricing: {
        plans: [
            {
                id: "TRIAL",
                name: "7-Day Trial",
                price: "$0",
                interval: "7 days",
                features: ["Access to all features", "Limit 10 tickers/day", "Standard support"],
                buttonText: "Start Free Trial",
                highlight: false,
            },
            {
                id: "PRO",
                name: "Pro",
                price: "$49.99",
                interval: "year",
                features: ["AI Stock Reports", "Daily Watchlist Alerts", "News Impact Parsing", "Email Support"],
                buttonText: "Upgrade to Pro",
                highlight: true,
            },
            {
                id: "ELITE",
                name: "Elite",
                price: "$99.99",
                interval: "year",
                features: ["Unlimited Reports", "Real-time Risk Updates", "Priority Processing", "Advanced Scenarios"],
                buttonText: "Go Elite",
                highlight: false,
            },
        ],
    },
};
