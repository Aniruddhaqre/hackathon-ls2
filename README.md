# SERP_Intel — Competitor Intelligence Dashboard

**SERP_Intel** is an on-demand competitive SEO intelligence tool built for agencies, pitch teams, and business stakeholders who need fast, presentation-ready insight into how a client stacks up against rivals across a defined keyword universe.

Configure a client domain, up to four competitors, a target geography, and a keyword list — then receive a full competitive footprint analysis with ranking distribution, search volume metrics, SERP feature intelligence, AI-generated strategic recommendations, and a client-ready PDF export. Sign in with Google to automatically save every run to your personal history and revisit complete dashboard snapshots anytime.

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Our Approach](#our-approach)
- [Existing Solutions & Limitations](#existing-solutions--limitations)
- [Why SERP_Intel Is Different](#why-serp_intel-is-different)
- [Metrics & Business Impact](#metrics--business-impact)
- [Architecture Overview](#architecture-overview)
- [Data Flow](#data-flow)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Supabase Setup](#supabase-setup)
- [Configuration](#configuration)
- [Pages & Routes](#pages--routes)
- [Usage Guide](#usage-guide)
- [Authentication & History](#authentication--history)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Deployment Notes](#deployment-notes)
- [Roadmap Considerations](#roadmap-considerations)

---

## Problem Statement

SEO competitive analysis is a core deliverable for agencies pitching new business, onboarding clients, or running quarterly reviews. Today, teams face a recurring set of problems:

| Challenge | Impact on Business |
|-----------|-------------------|
| **Fragmented tooling** | Analysts jump between rank trackers, keyword tools, and spreadsheets — losing hours per report |
| **Slow turnaround** | Building a competitive visibility report for a prospect can take 1–2 days before a pitch |
| **SERP blind spots** | Traditional rank reports ignore AI Overviews and Featured Snippets — the fastest-growing zero-click SERP surfaces |
| **Weak narrative for stakeholders** | Raw rank tables don't translate into strategic recommendations executives can act on |
| **High demo cost** | Running live API queries during sales demos burns credits and requires credentials on every machine |
| **No single competitive view** | Comparing one client against 3–4 competitors across dozens of keywords requires manual pivot tables |
| **Lost analysis work** | One-off reports disappear after the browser tab closes — no persistent record of past pitch analyses |

**SERP_Intel** addresses these gaps by collapsing the workflow into a single dashboard: sign in → input targets → run analysis → review metrics → export a PDF — with every run saved to your history for future reference.

---

## Our Approach

SERP_Intel follows a **configure → aggregate → visualize → recommend → persist** pipeline:

1. **Configure** — Define the client domain, up to four competitor domains, a geographic market, and a keyword universe (typed, pasted, or uploaded via CSV).

2. **Aggregate** — For each keyword, fetch live SERP data (or deterministic mock data), extract organic ranks for all tracked domains, and classify positions into six visibility buckets.

3. **Enrich** — Batch-fetch monthly search volume, competition level, and CPC data to prioritize high-value opportunities.

4. **Visualize** — Render executive KPIs, distribution charts, bucket summary tables, and a per-keyword position matrix.

5. **Recommend** — Generate three AI-grounded insight blocks (competitive gap, SERP real estate, strategic recommendation) using Google Gemini, with a deterministic template fallback when no API key is configured.

6. **Export** — Produce a branded PDF report suitable for pitch decks and client deliverables.

7. **Persist** — When signed in with Google, automatically save the complete analysis payload (API results + AI insights) to Supabase so users can revisit any past run from the History tab.

The design prioritizes **speed for pitch scenarios** while giving each user a **personal archive of competitive snapshots** — ideal for prospect evaluations, quarterly business reviews, and comparing analyses over time.

---

## Existing Solutions & Limitations

| Solution | What It Does Well | Key Limitations for Pitch/Review Workflows |
|----------|-------------------|-------------------------------------------|
| **SEMrush / Ahrefs / Moz** | Comprehensive SEO suites with historical data, backlink analysis, site audits | Expensive per-seat licensing; steep learning curve; not optimized for one-off prospect reports; SERP feature views are scattered across modules |
| **Agency rank trackers** (AccuRanker, STAT, etc.) | Reliable daily/weekly rank tracking for retained clients | Requires pre-configured campaigns; poor fit for ad-hoc competitor comparisons; limited AI Overview tracking |
| **Manual spreadsheets** | Free, fully customizable | Error-prone; no live SERP data; hours of copy-paste; no SERP feature detection; not presentation-ready |
| **Google Search Console** | Authoritative first-party data for owned properties | No competitor visibility; no market-wide keyword set analysis |
| **Looker Studio / BI dashboards** | Great for ongoing reporting | Requires upstream ETL pipelines and data warehouse investment before first insight |

### Common gaps across existing tools

- **No unified multi-competitor footprint** — Most tools show one domain at a time; comparing 5 domains across 50 keywords means 5 separate exports.
- **Legacy SERP mindset** — Many platforms still center on "position 1–10" without bucketed visibility analysis or AI Overview prevalence tracking.
- **Analysis ≠ narrative** — Dashboards show numbers; they rarely produce the "so what?" paragraph a VP of Marketing needs.
- **Demo friction** — Sales teams can't easily demo competitive intelligence without live subscriptions and API access on every laptop.
- **No pitch-run archive** — Ad-hoc competitive analyses for prospects are rarely stored in a retrievable, replayable format.

---

## Why SERP_Intel Is Different

| Capability | SERP_Intel | Typical Alternatives |
|------------|-----------|---------------------|
| **Time to first report** | Minutes | Hours to days |
| **Multi-competitor comparison** | Up to 4 rivals in one view | Usually one-at-a-time |
| **AI Overview tracking** | Per-keyword flag + aggregate % | Often missing or add-on |
| **Featured Snippet ownership** | Per-domain win count + leader | Limited or manual |
| **Strategic narrative** | AI-generated 3-part insight card | Manual analyst write-up |
| **Pitch/demo mode** | Mock Mode — zero API cost | Requires live subscription |
| **Keyword import** | CSV upload + textarea | CSV in some tools, not pitch-focused |
| **Client deliverable** | One-click PDF export | Manual screenshot/PDF assembly |
| **User accounts** | Google Sign-In via Supabase | Per-tool subscriptions |
| **Run history** | Full dashboard snapshots saved per user | Often none for ad-hoc reports |
| **Setup complexity** | Single-page app, focused API routes | Multi-module SaaS onboarding |

### Core advantages

1. **Pitch-first workflow** — Built for the moment an agency needs to show a prospect "here's where you stand vs. your top 3 competitors" before signing a retainer.

2. **Modern SERP awareness** — Tracks AI Overviews and Featured Snippets alongside organic ranks, reflecting how search results actually look in 2025–2026.

3. **Bucketed visibility model** — Instead of fixating on position #7 vs #9, keywords are classified into actionable tiers (Top 1, Rank 2–5, Rank 6–10, Rank 11–30, Rank 31–50, Rank 51+), making gap analysis intuitive for non-SEO stakeholders.

4. **Volume-weighted prioritization** — Search volume, competition, and CPC are attached to every keyword row so teams focus on high-impact terms first.

5. **Persistent run history** — Every signed-in analysis is stored with the full API response and AI insights, so you can reopen any past dashboard without re-running expensive SERP queries.

6. **Graceful degradation** — Mock Mode for demos, template insights when Gemini is unavailable, guest analysis without login, and clear error hints when credentials are missing.

---

## Metrics & Business Impact

SERP_Intel surfaces metrics that directly support sales, strategy, and executive conversations.

### Executive KPI Ribbon

| Metric | What It Tells Stakeholders | Business Action |
|--------|---------------------------|-----------------|
| **Top 1 Share of Voice** | Which domain owns the most #1 positions across the keyword set | Identifies the SERP leader and quantifies dominance |
| **Total Monthly Volume** | Aggregate search demand of the analyzed keyword universe | Sizes the market opportunity in monthly searches |
| **AI Overview Appearances** | % of keywords where Google shows an AI-generated answer | Flags zero-click risk and content strategy pivots |
| **Featured Snippet Leader** | Which domain wins the most answer boxes | Reveals who captures clicks above the fold |

### Visibility Bucket Distribution

Keywords are classified into six buckets per domain:

| Bucket | Rank Range | Strategic Meaning |
|--------|-----------|-------------------|
| Top 1 | Position 1 | Maximum visibility and CTR |
| Rank 2–5 | Positions 2–5 | Above-the-fold presence, displacement targets |
| Rank 6–10 | Positions 6–10 | Page-one visibility, optimization candidates |
| Rank 11–30 | Positions 11–30 | Page-two/three — content gap signals |
| Rank 31–50 | Positions 31–50 | Low visibility — long-tail recovery |
| Rank 51+ | Unranked or beyond 50 | Critical content/authority gaps |

### Per-Keyword Matrix

Each keyword row includes:

- Monthly search volume
- Competition level (LOW / MEDIUM / HIGH)
- Cost-per-click (CPC)
- Organic rank per tracked domain
- AI Overview presence (yes/no)
- Featured Snippet owner

### AI Insight Cards

Three narrative blocks translate data into decisions:

1. **Competitive Gap Analysis** — Structural weaknesses where competitors dominate top-10 visibility
2. **SERP Real Estate Snapshot** — AI Overview threat level and Featured Snippet capture analysis
3. **Strategic Recommendation** — Actionable next steps (content clusters, snippet optimization, authority building)

### Quantified improvements vs. manual workflows

| Workflow Step | Manual Process | With SERP_Intel | Improvement |
|--------------|---------------|-----------------|-------------|
| Keyword rank collection (50 keywords × 5 domains) | ~4–6 hours | ~2–5 minutes (live API) | **~95% time reduction** |
| SERP feature audit (AI Overview + Snippets) | ~2–3 hours manual SERP checks | Automatic per keyword | **100% automation** |
| Competitive summary write-up | ~1–2 hours analyst time | ~5 seconds (AI insights) | **~99% time reduction** |
| Client-ready PDF report | ~30–60 min formatting | One-click export | **Instant deliverable** |
| Sales demo preparation | Requires live tool access + data setup | Mock Mode, zero API cost | **Zero-friction demos** |
| Revisiting a past pitch analysis | Re-run all queries or find old PDF | One click in History tab | **Instant replay** |

---

## Architecture Overview

```
┌──────────────────────────────────────────────────────────────────────────┐
│                           Browser (React 19)                             │
│  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐  ┌───────────────┐  │
│  │ AuthButton  │  │ ConfigLaunch │  │ HistoryPanel│  │ ExportButton  │  │
│  │ Google OAuth│  │ pad + CSV    │  │ (past runs) │  │ (jsPDF)       │  │
│  └──────┬──────┘  └──────┬───────┘  └──────▲──────┘  └───────────────┘  │
│         │                │                  │                             │
│         │         POST /api/analyze         GET /api/history              │
└─────────┼────────────────┼──────────────────┼─────────────────────────────┘
          │                │                  │
          ▼                ▼                  ▼
┌──────────────────────────────────────────────────────────────────────────┐
│                      Next.js 15 App Router (Server)                      │
│  ┌────────────────┐  ┌──────────────────────────────────────────────┐  │
│  │ middleware.js  │  │              API Routes                       │  │
│  │ Session refresh│  │  POST /api/analyze  — run + save history      │  │
│  └────────────────┘  │  GET  /api/history  — list user's runs        │  │
│  ┌────────────────┐  │  GET  /api/history/[id] — full run snapshot   │  │
│  │ /auth/callback │  │  DELETE /api/history/[id] — remove a run      │  │
│  │ OAuth redirect │  └──────────────────────────────────────────────┘  │
│  └────────────────┘                                                     │
└──────────────────────────────────────────────────────────────────────────┘
          │                    │                         │
          ▼                    ▼                         ▼
┌──────────────────┐  ┌──────────────────┐    ┌──────────────────┐
│    Supabase      │  │   DataForSEO     │    │  Google Gemini   │
│  Auth (Google)   │  │  SERP Live API   │    │  (optional LLM)  │
│  PostgreSQL +    │  │  Search Volume   │    │                  │
│  Row Level Sec.  │  │                  │    │                  │
└──────────────────┘  └──────────────────┘    └──────────────────┘
```

### Layer responsibilities

| Layer | Location | Responsibility |
|-------|----------|---------------|
| **Presentation** | `app/(marketing)/`, `app/app/`, `components/` | Landing, tutorial, tool dashboard, charts, history |
| **Marketing** | `components/marketing/` | Landing sections, site header/footer, tutorial content |
| **Auth** | `components/AuthProvider.js`, `middleware.js`, `app/auth/callback/` | Google OAuth session management |
| **API Gateway** | `app/api/analyze/`, `app/api/history/` | Analysis orchestration, history CRUD |
| **Persistence** | `lib/save-analysis-run.js`, Supabase | Store full analysis snapshots per user |
| **SERP Processing** | `lib/serp-processor.js` | Rank extraction, bucket classification, aggregation |
| **External Data** | `lib/dataforseo-client.js` | DataForSEO SERP + search volume API calls |
| **Mock Data** | `lib/mock-data.js` | Deterministic SERP/volume data for demos |
| **AI Insights** | `lib/llm-insights.js` | Gemini prompt + template fallback |
| **PDF Export** | `lib/pdf-report.js` | Branded client deliverable generation |
| **Shared Utils** | `lib/constants.js` | Domain normalization, keyword/CSV parsing, locations |
| **Supabase Clients** | `lib/supabase/` | Browser, server, and middleware Supabase clients |

---

## Data Flow

### Analysis pipeline

```
User Input
  │
  ├─ Client domain           ──► normalizeDomain()
  ├─ Competitor domains (≤4) ──► normalizeDomain()
  ├─ Location code           ──► DataForSEO location_code
  ├─ Keywords (text/CSV)     ──► parseKeywords() / parseCsvKeywords()
  └─ Mock Mode flag          ──► Route to mock or live data
  │
  ▼
For each keyword ──────────────────────────────────────────────┐
  │                                                             │
  ├─ [Live]  fetchSerpData() ──► DataForSEO SERP Live Advanced │
  ├─ [Mock]  buildMockSerpItems() ──► Deterministic local data  │
  │                                                             │
  ▼                                                             │
processKeywordResult()                                          │
  ├─ extractOrganicRanks() ──► Best rank per tracked domain     │
  └─ extractFeatureFlags() ──► AI Overview + Featured Snippet   │
  │◄────────────────────────────────────────────────────────────┘
  │
  ▼
fetchSearchVolume() (batch) ──► Volume, competition, CPC
  │
  ▼
aggregateResults() + computeVolumeMetrics() + generateInsights()
  │
  ▼
JSON Response ──► Dashboard renders charts, tables, insight cards
  │
  ├─ [Signed in] saveAnalysisRun() ──► Supabase analysis_runs table
  └─ ExportButton ──► pdf-report.js ──► Downloadable PDF
```

### History replay pipeline

```
History Tab
  │
  ▼
GET /api/history ──► List run summaries (client, keywords, date, volume)
  │
  ▼
User clicks a run
  │
  ▼
GET /api/history/[id] ──► Full results JSONB from Supabase
  │
  ▼
AnalysisResults component ──► Complete dashboard restored (charts, AI insights, PDF export)
```

---

## Tech Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router) | Full-stack React with API routes |
| **UI Library** | [React 19](https://react.dev/) | Component-based dashboard |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first responsive design |
| **Charts** | [Recharts 2](https://recharts.org/) | Distribution and volume visualizations |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent iconography |
| **HTTP Client** | [Axios](https://axios-http.com/) | DataForSEO API requests |
| **PDF Generation** | [jsPDF](https://github.com/parallax/jsPDF) + [jsPDF-AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) | Client-side report export |
| **Auth & Database** | [Supabase](https://supabase.com/) | Google OAuth, PostgreSQL, Row Level Security |
| **Supabase SSR** | [@supabase/ssr](https://supabase.com/docs/guides/auth/server-side/nextjs) | Cookie-based auth in Next.js |
| **SERP Data** | [DataForSEO](https://dataforseo.com/) | Live Google SERP + search volume |
| **AI Insights** | [Google Gemini](https://ai.google.dev/) | Strategic narrative generation |
| **Language** | JavaScript (ES Modules) | No TypeScript — fast iteration |

---

## Project Structure

```
SERP_Intel/
├── app/
│   ├── (marketing)/
│   │   ├── layout.js               # Marketing shell (header + footer)
│   │   ├── page.js                 # Landing page (/)
│   │   └── tutorial/
│   │       └── page.js             # Tutorial guide (/tutorial)
│   ├── app/
│   │   └── page.js                 # Tool dashboard (/app)
│   ├── api/
│   │   ├── analyze/
│   │   │   └── route.js            # POST — run analysis + auto-save history
│   │   └── history/
│   │       ├── route.js            # GET — list user's saved runs
│   │       └── [id]/
│   │           └── route.js        # GET/DELETE — single run
│   ├── auth/
│   │   └── callback/
│   │       └── route.js            # Google OAuth redirect handler
│   ├── globals.css
│   └── layout.js                   # Root layout + AuthProvider
├── components/
│   ├── marketing/
│   │   ├── SiteHeader.js           # Nav: Home, Tutorial, Launch App
│   │   ├── SiteFooter.js
│   │   ├── HeroSection.js          # Landing page sections
│   │   ├── PainSection.js
│   │   ├── BeforeAfterSection.js
│   │   ├── HowItWorksSection.js
│   │   ├── FeaturesSection.js
│   │   ├── AudienceSection.js
│   │   ├── CtaSection.js
│   │   └── TutorialContent.js      # Tutorial page body
│   ├── AnalysisResults.js          # Reusable dashboard (live + historical runs)
│   ├── AuthButton.js               # Google sign-in / sign-out
│   ├── AuthProvider.js             # Auth context + session state
│   ├── BucketSummaryTable.js
│   ├── ConfigLaunchpad.js          # Input form + CSV upload
│   ├── DistributionChart.js
│   ├── ExportButton.js
│   ├── HistoryPanel.js             # History list + run detail view
│   ├── InsightCard.js
│   ├── KeywordDataGrid.js
│   ├── MetricsRibbon.js
│   ├── MockModeToggle.js
│   └── SearchVolumeChart.js
├── lib/
│   ├── supabase/
│   │   ├── client.js               # Browser Supabase client
│   │   ├── server.js               # Server Supabase client (API routes)
│   │   └── middleware.js           # Session refresh helper
│   ├── constants.js                # Utils, locations, keyword/CSV parsing
│   ├── dataforseo-client.js
│   ├── llm-insights.js
│   ├── mock-data.js
│   ├── pdf-report.js
│   ├── save-analysis-run.js        # Persist run to Supabase
│   └── serp-processor.js
├── supabase/
│   └── migrations/
│       └── 001_analysis_runs.sql   # Database schema + RLS policies
├── middleware.js                   # Auth cookie refresh on every request
├── .env.example
├── .gitignore
├── jsconfig.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.x or later
- **npm** (included with Node.js)
- **Supabase project** (for auth + history) — [supabase.com](https://supabase.com/)
- **DataForSEO account** (for live mode) — [dataforseo.com](https://dataforseo.com/)
- **Google Gemini API key** (optional, for AI insights) — [ai.google.dev](https://ai.google.dev/)
- **Google Cloud OAuth credentials** (for Google Sign-In) — [console.cloud.google.com](https://console.cloud.google.com/)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd SERP_Intel

# Install dependencies
npm install

# Copy environment template
cp .env.example .env
```

### Environment Setup

Edit `.env` with your credentials:

```env
# DataForSEO (live SERP + search volume)
DATAFORSEO_LOGIN=your_login
DATAFORSEO_PASSWORD=your_password

# Google Gemini (AI insights — optional, template fallback if missing)
GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL=gemini-2.0-flash

# Supabase (auth + history — required for sign-in and run persistence)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

| Variable | Required | Description |
|----------|----------|-------------|
| `DATAFORSEO_LOGIN` | Live mode only | DataForSEO API login email |
| `DATAFORSEO_PASSWORD` | Live mode only | DataForSEO API password |
| `GEMINI_API_KEY` | Optional | Enables AI-generated insights; template fallback used if missing |
| `GEMINI_MODEL` | Optional | Gemini model ID (default: `gemini-2.0-flash`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Auth + history | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Auth + history | Supabase anonymous/public API key |

> **Note:** `.env` is gitignored. Never commit secrets. Use `.env.example` as the template for required variables.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page, or go directly to [http://localhost:3000/app](http://localhost:3000/app) for the tool.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Supabase Setup

Follow these steps once to enable Google Sign-In and analysis history.

### 1. Create a Supabase project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) and create a new project.
2. Copy the **Project URL** and **anon public key** from **Settings → API** into your `.env`.

### 2. Run the database migration

Open **SQL Editor** in the Supabase dashboard and run the contents of:

```
supabase/migrations/001_analysis_runs.sql
```

This creates the `analysis_runs` table with Row Level Security (RLS) so each user can only access their own runs.

### 3. Enable Google OAuth

1. In Supabase: **Authentication → Providers → Google** — enable and add your Google OAuth Client ID and Secret.
2. In [Google Cloud Console](https://console.cloud.google.com/): create OAuth 2.0 credentials (Web application type).
3. Add the Supabase callback URL from the Google provider settings page to your Google OAuth **Authorized redirect URIs**.

### 4. Configure redirect URLs

In Supabase: **Authentication → URL Configuration**:

| Setting | Development | Production |
|---------|-------------|------------|
| **Site URL** | `http://localhost:3000` | `https://your-domain.com` |
| **Redirect URLs** | `http://localhost:3000/auth/callback` | `https://your-domain.com/auth/callback` |

---

## Configuration

### Supported Locations

| Market | Location Code |
|--------|--------------|
| United States | 2840 |
| United Kingdom | 2826 |
| Canada | 2124 |
| Australia | 2036 |
| Germany | 2276 |
| France | 2250 |
| India | 2356 |

### Keyword Input Formats

Keywords can be entered three ways:

1. **Textarea** — One keyword per line, or comma/semicolon separated
2. **CSV upload** — Click **Upload CSV** to import a file; the first column is used as the keyword
3. **CSV with header** — Files with a `keyword`, `keywords`, `query`, or `search term` header row are auto-detected; quoted CSV fields and deduplication are supported

Example CSV:

```csv
keyword
best crm software
email marketing tools
project management app
```

Or single-column without header:

```csv
best crm software
email marketing tools
project management app
```

### Mock Mode

Toggle **Mock Mode** at the top of the dashboard to run analyses with deterministic local data — no API credentials or credits required. Ideal for:

- Sales demos and pitch rehearsals
- UI/UX testing
- Development without API costs

---

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Marketing page — problem statement, features, CTAs |
| `/app` | Tool | MVP dashboard — run analyses, view results, history |
| `/tutorial` | Tutorial | Step-by-step usage guide and results interpretation |

Google OAuth redirects to `/app` after sign-in.

---

## Usage Guide

Visit the [tutorial page](/tutorial) for a detailed walkthrough of every dashboard section. Quick start:

### Step 1 — Open the tool

Go to **`/app`** (or click **Launch App** / **Try the Tool** from the landing page).

### Step 2 — Sign In (recommended)

Click **Sign in with Google** in the header. Signing in enables automatic history saving. You can still run analyses as a guest, but runs won't be persisted.

### Step 3 — Configure Targets

On the **New Analysis** tab:

1. Enter the **client website domain** (e.g., `acme-corp.com`)
2. Add up to **4 competitor domains**
3. Select the **target geographic market**
4. Enter or upload your **keyword list** (textarea or CSV)

### Step 4 — Choose Mode

- **Mock Mode ON** — Instant results with sample data (default for first run)
- **Mock Mode OFF** — Live DataForSEO queries (requires credentials in `.env`)

### Step 5 — Run Analysis

Click **Run Competitive Analysis**. The system will:

- Fetch SERP data for each keyword (up to depth 50)
- Extract organic ranks for all tracked domains
- Detect AI Overviews and Featured Snippet ownership
- Batch-fetch search volume, competition, and CPC
- Generate AI strategic insights
- Render the full dashboard
- **Auto-save to history** if you are signed in

### Step 6 — Review & Export

- Review the **Executive Visualization Panel** — KPIs, charts, tables, and insights
- Click **Export PDF** to download a branded client report

### Step 7 — Browse History

Switch to the **History** tab to:

- See all past runs with client domain, keyword count, location, volume, and date
- Click any run to open the **complete dashboard snapshot**
- Export PDF from historical runs
- Delete runs you no longer need

---

## Authentication & History

### How auth works

| Component | Role |
|-----------|------|
| `AuthProvider` | Wraps the app; tracks user session via Supabase `onAuthStateChange` |
| `AuthButton` | Sign in with Google / sign out UI in the header |
| `middleware.js` | Refreshes auth cookies on every request |
| `app/auth/callback/route.js` | Handles OAuth redirect and exchanges code for session |

### What gets saved

When a signed-in user completes an analysis, the full response is stored in Supabase:

- Client and competitor domains
- Location and keyword count
- Original keyword list (raw text)
- Mock mode flag
- **Complete `results` JSON** — metrics, chart data, keyword rows, AI insights, bucket labels

This means historical runs replay the exact dashboard without re-querying DataForSEO or Gemini.

### Access control

- **Row Level Security (RLS)** ensures users only see their own runs
- History API routes return `401 Unauthorized` for unauthenticated requests
- Guest users can run analyses but receive a prompt to sign in for history saving

---

## Database Schema

### `analysis_runs` table

| Column | Type | Description |
|--------|------|-------------|
| `id` | `uuid` | Primary key |
| `user_id` | `uuid` | FK to `auth.users` — owner of the run |
| `client_domain` | `text` | Normalized client domain |
| `competitor_domains` | `text[]` | Array of competitor domains |
| `location_code` | `integer` | DataForSEO location code |
| `location_label` | `text` | Human-readable location name |
| `keyword_count` | `integer` | Number of keywords analyzed |
| `keywords_raw` | `text` | Original keyword input string |
| `mock_mode` | `boolean` | Whether mock data was used |
| `results` | `jsonb` | Full analysis response payload |
| `created_at` | `timestamptz` | When the run was saved |

### RLS policies

- **SELECT** — Users can view only their own runs
- **INSERT** — Users can insert runs linked to their own `user_id`
- **DELETE** — Users can delete only their own runs

---

## API Reference

### `POST /api/analyze`

Runs a full competitive analysis. Auto-saves to history when the request comes from an authenticated session.

**Request body:**

```json
{
  "clientUrl": "acme-corp.com",
  "competitors": ["hubspot.com", "salesforce.com"],
  "locationCode": 2840,
  "keywords": "best crm software\nemail marketing tools",
  "mockMode": true
}
```

**Success response (200)** — includes standard analysis fields plus:

```json
{
  "success": true,
  "mockMode": true,
  "historyId": "uuid-of-saved-run-or-null",
  "savedToHistory": true,
  "meta": { "..." },
  "metrics": { "..." },
  "competitors": [],
  "keywordRows": [],
  "chartData": [],
  "insights": { "..." }
}
```

| Field | Description |
|-------|-------------|
| `historyId` | UUID of the saved run, or `null` if not signed in or save failed |
| `savedToHistory` | `true` if the run was persisted to Supabase |

**Error responses:**

| Status | Condition |
|--------|-----------|
| 400 | Missing client URL or keywords |
| 502 | DataForSEO API failure (includes hint to enable Mock Mode) |
| 500 | Unexpected server error |

---

### `GET /api/history`

Returns a summary list of the authenticated user's saved runs.

**Response (200):**

```json
{
  "runs": [
    {
      "id": "uuid",
      "clientDomain": "acme-corp.com",
      "competitorDomains": ["hubspot.com"],
      "locationLabel": "United States",
      "keywordCount": 5,
      "mockMode": false,
      "createdAt": "2026-07-11T09:30:00.000Z",
      "totalMonthlyVolume": 45000,
      "top1Leader": "Client"
    }
  ]
}
```

| Status | Condition |
|--------|-----------|
| 401 | Not authenticated |
| 503 | Supabase not configured |

---

### `GET /api/history/[id]`

Returns a single run with the full dashboard payload.

**Response (200):**

```json
{
  "id": "uuid",
  "clientDomain": "acme-corp.com",
  "competitorDomains": ["hubspot.com"],
  "locationLabel": "United States",
  "keywordCount": 5,
  "keywordsRaw": "best crm software\n...",
  "mockMode": false,
  "createdAt": "2026-07-11T09:30:00.000Z",
  "results": { "...full analysis response..." }
}
```

| Status | Condition |
|--------|-----------|
| 401 | Not authenticated |
| 404 | Run not found or not owned by user |
| 503 | Supabase not configured |

---

### `DELETE /api/history/[id]`

Deletes a saved run. Users can only delete their own runs.

**Response (200):** `{ "success": true }`

| Status | Condition |
|--------|-----------|
| 401 | Not authenticated |
| 503 | Supabase not configured |

---

## Deployment Notes

SERP_Intel is a standard Next.js application and can be deployed to:

- **Vercel** (recommended) — zero-config Next.js hosting
- **Docker** — containerize with `node:18-alpine`, run `npm run build && npm start`
- **Any Node.js host** — requires Node 18+, set environment variables on the platform

**Environment variables must be configured on the hosting platform** — never commit `.env` to version control.

For Vercel:

```bash
vercel env add DATAFORSEO_LOGIN
vercel env add DATAFORSEO_PASSWORD
vercel env add GEMINI_API_KEY
vercel env add GEMINI_MODEL
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

After deploying, update Supabase **URL Configuration** with your production domain and add `https://your-domain.com/auth/callback` to redirect URLs.

### `.gitignore`

The repository excludes build artifacts, dependencies, secrets, and OS/IDE files:

- `node_modules/`, `.next/`, `out/`
- `.env`, `.env.local`, and other env variants (`.env.example` is tracked)
- `.vercel`, logs, cache files, OS and IDE directories

---

## Roadmap Considerations

Potential enhancements for future iterations:

- **Trend analysis** — Compare multiple historical runs for the same client over time
- **Parallel SERP fetching** — Reduce analysis time for large keyword sets
- **Keyword limit warnings** — Alert users when keyword count exceeds cost/time thresholds
- **Additional SERP features** — People Also Ask, Local Pack, Shopping results
- **White-label PDF branding** — Agency logo and color customization
- **Scheduled reports** — Automated weekly/monthly competitive snapshots
- **Team workspaces** — Shared history across agency team members

---

## Who Benefits from SERP_Intel

| Role | How They Use It |
|------|----------------|
| **Agency pitch teams** | Generate prospect competitive reports before sales calls; revisit past pitch analyses from History |
| **SEO strategists** | Identify content gaps and SERP feature opportunities; compare runs over time |
| **Account managers** | Deliver quarterly visibility reviews to retained clients |
| **Marketing directors** | Understand share-of-voice vs. competitors without reading raw rank data |
| **Business development** | Demo competitive intelligence capabilities without live API costs (Mock Mode) |
| **Consultants / freelancers** | Produce professional deliverables with minimal tooling overhead |

---

## License

Private — internal use. See repository owner for licensing terms.

---

**SERP_Intel** · On-demand competitor intelligence for agencies & pitch teams
