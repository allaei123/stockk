export const translations = {
    en: {
        // Header
        aiEngineOnline: "AI ENGINE ONLINE",

        // Report Page
        marketTrajectory: "Market Trajectory",
        coreFundamentals: "Core Fundamentals",
        companyNarrative: "Company Narrative",
        aiIntelligence: "AI Intelligence Synthesis",
        newsStream: "News Stream",
        sentiment: "Sentiment",
        financialPerformance: "Financial Performance",

        // Metrics
        peRatio: "P/E Ratio",
        priceBook: "Price/Book",
        employees: "Employees",
        marketCap: "Market Cap",
        divYield: "Div. Yield",
        profitMargin: "Profit Margin",
        fiftyTwoWeekHigh: "52W High",
        fiftyTwoWeekLow: "52W Low",

        // Chart
        priceChart: "Price Chart",
        volume: "Volume",

        // Buttons
        backToDashboard: "Back to Dashboard",
        readFullProfile: "Read Full Profile",

        // Watchlist
        personalWatchlist: "Personal Watchlist",
        yourSelections: "Your Selections.",
        monitorPerformance: "Monitor the performance of instruments you're closely tracking for potential research execution.",
        addTicker: "Add Ticker",
        addToWatchlist: "Add to Watchlist",
        enterTicker: "Enter a ticker symbol to add it to your watchlist.",
        adding: "Adding...",

        // Sidebar
        searchHub: "Search Hub",
        watchlist: "Watchlist",
        recentResearch: "Recent Research",
        intelligenceHub: "Intelligence Hub",
        aiPredictions: "AI Predictions",
        customAgents: "Custom Agents",
        terminal: "Terminal",
        intelligence: "Intelligence",
        researchPlan: "Research Plan",
        proLicenseActive: "Pro License Active",

        // Performance
        performance: "Performance",
        oneDay: "1D",
        oneWeek: "1W",
        oneMonth: "1M",

        // News
        readMore: "Read More",

        // Landing Page
        heroTitle: "Stop Guessing. Start Knowing.",
        heroSubtitle: "Get institutional-grade stock research in seconds. No jargon, just clear AI-powered insights, risks, and scenarios.",
        startFreeTrial: "Start 7-Day Free Trial",
        learnMore: "Learn More",
        aiResearchReports: "AI Research Reports",
        aiResearchReportsDesc: "Instant comprehensive reports covering deep fundamentals, latest news, and risk factors.",
        scenarioModeling: "Scenario Modeling",
        scenarioModelingDesc: "Bull, Base, and Bear cases generated instantly based on real-time data.",
        newsImpactScores: "News Impact Scores",
        newsImpactScoresDesc: "Understand exactly how specific news events impact stock price and sentiment.",

        // Pricing
        sevenDayTrial: "7-Day Trial",
        price7Days: "$0",
        interval7Days: "7 days",
        accessAllFeatures: "Access to all features",
        limit10Tickers: "Limit 10 tickers/day",
        standardSupport: "Standard support",
        pro: "Pro",
        pricePro: "$49.99",
        intervalYear: "/year",
        aiStockReports: "AI Stock Reports",
        dailyWatchlistAlerts: "Daily Watchlist Alerts",
        newsImpactParsing: "News Impact Parsing",
        emailSupport: "Email Support",
        upgradeToPro: "Upgrade to Pro",
        elite: "Elite",
        priceElite: "$99.99",
        unlimitedReports: "Unlimited Reports",
        realtimeRiskUpdates: "Real-time Risk Updates",
        priorityProcessing: "Priority Processing",
        advancedScenarios: "Advanced Scenarios",
        goElite: "Go Elite",

        // Common
        loading: "Loading...",
        error: "Error",
        noData: "No data available",
    },
};

export type TranslationKey = keyof typeof translations.en;
export type Language = keyof typeof translations;
