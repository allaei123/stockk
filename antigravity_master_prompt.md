# AI-Powered Stock Research App — “No Technical Knowledge” Master Prompt (for Antigravity)

> **Purpose of this document:**  
> You (Antigravity) must build a complete, production-ready web app (and optionally mobile-friendly UI) for an **AI-powered stock research platform**.  
> The user (Enes) has **zero technical knowledge** and will create the product only by prompting.  
> Therefore, every step must be explicit, deterministic, and leave no ambiguity.

---

## 0) Non-Negotiables (Project Rules)

1) **No investment advice**  
   - The app must NOT say “Buy/Sell/Target price”.  
   - It must provide **research, explanations, risks, scenarios**, and **source-backed summaries**.
   - Add a clear disclaimer: “For informational purposes only.”

2) **Annual subscriptions only**  
   - Pro: **$49.99/year**  
   - Elite: **$99.99/year**  
   - **7-day free trial**, then auto-convert to annual unless canceled.

3) **Data ingestion will use Apify Actors** (user provided):
   - Actor A: https://console.apify.com/actors/aaSpP7M39TUNh1Xto/input  
   - Actor B: https://console.apify.com/actors/js1CuMwbLnhJEQeW9/input  
   - Antigravity must open these pages, read their Input/Output schema, and integrate.

4) **User has no tech skills**  
   - The build must be as “prompt-driven” as possible.
   - Provide a self-contained UI and admin panel so the user can operate it without coding.

---

## 1) Product Definition (What We Are Building)

### Product name (working)
**EquityLens** (placeholder; can be renamed)

### What it is
A subscription-based **AI research terminal** for stocks, focused on:
- AI stock reports (fundamentals + narrative)
- News impact scoring
- Earnings/transcript intelligence (if data available)
- Risk + scenario modeling
- Watchlists + alerts
- Optional portfolio dashboard

### What it is NOT
- Not a broker
- Not a signal group
- Not an auto-trading app
- Not “get-rich-fast” content

---

## 2) Users & Roles

### Roles
1) **Guest (not logged in)**
   - Can view marketing landing pages
   - Can preview 1–2 demo reports (mock data)

2) **Trial user**
   - Has full access but with limits (rate limits / daily cap)
   - Must add payment method to start trial

3) **Paid user (Pro / Elite)**
   - Feature access depends on plan

4) **Admin (owner)**
   - Can manage users, plans, content, API keys
   - Can monitor ingestion jobs, costs, errors
   - Can change app settings (limits, caches, prompts)

---

## 3) Core User Experience (The “Screens” We Must Build)

### A) Landing & Growth
1) **Landing page**
   - Value proposition
   - Features
   - Pricing cards (Pro / Elite)
   - “Start free trial” CTA
   - Trust elements: disclaimer, privacy, data sources, support email

2) **Pricing page**
   - Compare Pro vs Elite
   - Trial rules

3) **Auth pages**
   - Sign up / sign in
   - Password reset
   - Email verification (recommended)

4) **Onboarding**
   - Ask user:
     - markets (US / EU / TR options)
     - risk preference (low/medium/high)
     - watchlist seed tickers
   - Then route to dashboard

---

### B) App Core Screens (Must-Have)
5) **Dashboard**
   - Search bar for tickers
   - Watchlist summary cards
   - Latest notable news impacts (top 5)
   - Upcoming earnings (if available)
   - “Daily Brief” AI digest

6) **Stock Page (Most important screen)**
   Sections:
   - Overview: price snapshot, market cap, sector, quick metrics
   - **AI Report (main)**
   - Fundamentals table (revenue, profit, margin, debt, valuation)
   - News impact feed (scored)
   - Scenarios: bull/base/bear with assumptions
   - Risk map (macro/sector/company)
   - Sources used (links or source IDs)

7) **AI Report Viewer**
   - A clean “report card” layout
   - Download/share options (optional)
   - “Ask follow-up questions” chat box:
     - “Explain why debt risk is high”
     - “Summarize last 90 days catalysts”

8) **News Intelligence**
   - Stock-specific news feed
   - Filter: positive/neutral/negative
   - Sort: newest / highest impact
   - “Why this matters” AI explanation

9) **Watchlist**
   - Add/remove tickers
   - Set alert rules:
     - “Notify me when sentiment turns negative”
     - “Notify on unusual volatility”
     - “Notify on new filings/earnings events” (if available)

10) **Settings**
   - Plan status, trial countdown, billing portal
   - Notification preferences (email/push)
   - Data region/timezone

---

### C) Optional “Nice to Have” (After MVP)
11) **Portfolio Dashboard**
   - Manual positions input (shares, avg price)
   - Performance chart
   - Risk exposure summary

12) **Screener / Discovery**
   - Filtered lists (sector, valuation ranges)
   - AI: “top 5 interesting names & why”

---

## 4) Feature-to-Pricing Mapping (Very Explicit)

### Trial (7 days)
- Access to most features with usage caps:
  - Max tickers analyzed/day: e.g. 10
  - Max AI questions/day: e.g. 30
  - News feed limited to last 7 days

### Pro ($49.99/year)
- AI stock reports (limited)
- Watchlist
- News summaries + sentiment (limited)
- Scenario & risk (basic)
- Email alerts (basic)
- Daily brief

### Elite ($99.99/year)
- Unlimited AI reports
- Full news impact scoring
- Advanced risk & scenarios
- Priority AI processing
- Advanced alerts
- Upload documents for analysis (if implemented)
- Faster refresh intervals

---

## 5) Data Sources & How We Use Apify (Critical)

### Provided actors (must integrate)
- Actor A: https://console.apify.com/actors/aaSpP7M39TUNh1Xto/input  
- Actor B: https://console.apify.com/actors/js1CuMwbLnhJEQeW9/input  

> Important: these links require Apify Console login.  
> Antigravity must open them and extract:
- Actor name
- What it scrapes (market data / news / filings / earnings etc.)
- Input fields (schema)
- Output fields (dataset item structure)
- Any proxy/auth requirements
- Limits/cost characteristics

### How to integrate (data pipeline)
We will implement a **data ingestion layer**:

1) **Ingestion Request**
   - User opens a Stock Page for ticker X
   - Backend checks if cached data exists and is fresh
   - If stale/missing → trigger Apify actor run

2) **Apify Actor Run**
   - Backend calls Apify Run endpoint with input JSON required by actor
   - Wait for completion or poll status
   - Fetch dataset results

3) **Normalization**
   Convert actor output to consistent internal schemas:
   - ticker, exchange, currency
   - timestamps ISO
   - numeric parsing
   - deduplicate by unique URL/ID

4) **Storage**
   Save:
   - raw_data_json (for debugging)
   - normalized_data (for UI)
   - ai_outputs (summaries, scores)

5) **AI Processing**
   Run AI prompts on normalized data to generate:
   - stock report narrative
   - risk tags
   - scenarios
   - news impact score explanations

6) **Serve to UI**
   UI loads from internal API endpoints, not directly from Apify.

---

## 6) Caching Policy (So Costs Don’t Explode)

Define freshness windows:

- **Fundamentals:** refresh every 12–24 hours
- **Price snapshots:** refresh every 5–30 minutes (depending on plan)
- **News:** refresh every 15–60 minutes
- **Earnings/filings:** refresh every 1–6 hours or on event triggers

Plan-based:
- Pro: slower refresh
- Elite: faster refresh

---

## 7) AI Prompting System (How AI Generates Outputs)

### Required AI outputs (per ticker)
1) **Executive Summary (5–10 lines)**
2) **Bull/Base/Bear scenarios** (each: assumptions + risks)
3) **Risk Map**
   - Macro risks
   - Sector risks
   - Company risks
4) **Key drivers**
   - what matters most for this company (3–7 bullets)
5) **News impact scores** (for each major news item)
6) **Explainability**
   - Each score/claim must cite a source item (news link, filing ID, dataset row)

### Safety constraints
- Must avoid “guaranteed”, “will go up”
- Use probability language: “may”, “could”, “historically”, “depending on”

### Internal prompt architecture
- System prompt: finance-neutral analyst, no advice, cite sources
- Template prompts:
  - Stock report prompt
  - News scoring prompt
  - Scenario prompt
  - Risk prompt
- Output must be structured JSON, then rendered to UI

---

## 8) Admin Panel (Owner Needs Zero Tech)

Build an **Admin UI** with:

### A) Data & Operations
- View ingestion jobs (success/fail)
- Rerun actor for ticker
- See Apify cost per day/week
- Cache management (clear cache for ticker)

### B) AI Controls
- Edit prompt templates (text boxes)
- Set max tokens / temperature
- Change daily limits for plans
- View AI output logs

### C) Billing
- List users & plan status
- Trial start/end
- Cancel/refund helpers (via Stripe portal)

### D) Content
- Landing page texts editable
- FAQ management

---

## 9) Billing & Trial Implementation (Mandatory)

### Use Stripe
- Stripe Checkout for trial start (credit card required)
- Stripe subscriptions yearly:
  - Pro $49.99/year
  - Elite $99.99/year
- Trial = 7 days
- Cancel anytime during trial

### In-app “Billing Portal” button
- Opens Stripe customer portal to:
  - cancel
  - update card
  - change plan

### Trial conversion UX
- Show countdown banner:
  - “Trial ends in X days”
- Email reminder at day 5–6

---

## 10) Notifications

Minimum: email alerts  
Optional: push notifications

Alerts:
- “High-impact negative news detected on your watchlist”
- “New earnings event or filing detected”
- “Risk score increased due to debt/volatility changes”

---

## 11) Interfaces / “Which UIs will Antigravity use?”

Antigravity must use and/or generate:

### A) Builder/Dev interface (core)
- Antigravity’s own app-builder environment to create:
  - frontend pages
  - backend APIs
  - database tables
  - authentication
  - Stripe integration

### B) Apify Console interface (data)
- Required to configure actors:
  - Inspect Input schema
  - Test runs
  - View dataset outputs
  - Confirm quotas/costs

### C) Stripe Dashboard interface (payments)
- Create products/prices
- Enable trial
- View subscriptions
- Set webhooks

### D) Deployment interface (hosting)
- One-click deployment recommended
- Must provide:
  - environment variables settings
  - domain connection
  - logs monitoring

### E) Analytics interface (growth)
- PostHog or GA (optional)
- Track:
  - trial starts
  - conversion
  - most viewed tickers

> If Antigravity can’t natively provide some of these, it must instruct the user with explicit steps in-app.

---

## 12) Database Schemas (Concrete Tables)

Antigravity should create these tables/collections:

1) **users**
- id, email, createdAt
- plan (trial/pro/elite)
- trialStart, trialEnd
- stripeCustomerId, stripeSubscriptionId

2) **tickers**
- ticker, exchange, companyName, sector, region

3) **watchlists**
- userId, ticker, createdAt

4) **raw_ingestions**
- id, source (apify_actor_A/B)
- ticker, requestInputJson
- rawOutputJson
- fetchedAt, status, error

5) **normalized_market_data**
- ticker, snapshotJson, updatedAt

6) **news_items**
- ticker, sourceUrl, title, publishedAt, rawJson

7) **ai_reports**
- ticker, reportJson, createdAt, modelVersion

8) **ai_news_scores**
- newsItemId, score, sentiment, explanation, createdAt

9) **alerts**
- userId, ticker, alertType, payloadJson, createdAt, deliveredAt

10) **usage_limits**
- userId, day, reportsUsed, aiQuestionsUsed, etc.

---

## 13) API Endpoints (What the frontend calls)

- GET /api/ticker/search?q=
- GET /api/ticker/:ticker/overview
- GET /api/ticker/:ticker/report
- GET /api/ticker/:ticker/news
- POST /api/ticker/:ticker/refresh (Elite/admin only)
- GET /api/watchlist
- POST /api/watchlist/add
- POST /api/watchlist/remove
- GET /api/billing/status
- POST /api/billing/checkout
- POST /api/billing/portal
- POST /api/alerts/test (admin)

All endpoints must enforce plan access + rate limits.

---

## 14) UI/UX Requirements (Design Guidance)

- Clean, premium, calm design (dark mode friendly)
- “Research terminal” vibe
- Cards, sections, clear typography
- Avoid clutter

Stock Page layout should be:
1) Header with ticker + quick stats  
2) AI Executive Summary card  
3) Fundamentals table  
4) Scenarios (tabs)  
5) Risks (tags + explanation)  
6) News feed (sortable)  
7) Sources section

---

## 15) Compliance & Safety Text (Must show in app)

### Disclaimer (footer + report page)
“This platform provides informational research summaries generated from public data sources. It is not financial advice. Please do your own research and consult a licensed professional.”

### Privacy
Explain what is stored:
- user email
- watchlist
- usage logs
- (optional) portfolio entries

---

## 16) Step-by-Step Build Plan (Antigravity must follow)

### Phase 1 — Foundations
1) Create project skeleton + routing
2) Add authentication
3) Create database tables
4) Build landing + pricing + onboarding

### Phase 2 — Data ingestion (Apify)
5) Add Apify integration layer
6) For each actor:
   - implement “run actor” + “fetch dataset” + “normalize”
7) Store raw + normalized data

### Phase 3 — AI generation
8) Implement prompt templates
9) Generate structured report JSON
10) Render report on UI

### Phase 4 — Watchlist + Alerts
11) Watchlist CRUD
12) Scheduled jobs for alert scanning (daily/hourly)
13) Email delivery

### Phase 5 — Billing
14) Stripe products (Pro/Elite)
15) 7-day trial
16) Webhooks to sync plan status

### Phase 6 — Admin Panel
17) Add admin UI pages for:
   - ingestion logs
   - prompts
   - usage limits
   - user management

### Phase 7 — Launch
18) Add domain
19) Add analytics
20) Write FAQ + support email

---

## 17) Mandatory Actions: Apify Actors (Fill These In)

Antigravity MUST open both Apify pages and copy details here:

### Actor A (aaSpP7M39TUNh1Xto)
- Actor Name:
- What it scrapes:
- Input JSON schema:
- Example Input:
- Output dataset fields:
- Output example item:
- Proxy/Auth required:
- Limits/cost notes:

### Actor B (js1CuMwbLnhJEQeW9)
- Actor Name:
- What it scrapes:
- Input JSON schema:
- Example Input:
- Output dataset fields:
- Output example item:
- Proxy/Auth required:
- Limits/cost notes:

---

## 18) Definition of Done (Acceptance Checklist)

The app is considered complete when:

- A user can:
  - sign up
  - start a 7-day trial with card
  - search a ticker
  - see a full AI report
  - see news with impact scoring
  - add tickers to watchlist
  - receive at least email alerts
  - upgrade/downgrade/cancel via billing portal

- Admin can:
  - see ingestion logs
  - rerun ingestion
  - edit prompts
  - adjust plan limits
  - see conversion metrics (optional)

---

## End of Document
