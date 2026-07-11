# SERP_Intel — Competitor Intelligence Dashboard

**SERP_Intel** is an on-demand competitive SEO intelligence tool built for agencies, pitch teams, and business stakeholders who need fast, presentation-ready insight into how a client stacks up against rivals across a defined keyword universe.

Configure a client domain, up to four competitors, a target geography, and a keyword list — then receive a full competitive footprint analysis with ranking distribution, search volume metrics, SERP feature intelligence, AI-generated strategic recommendations, and a client-ready PDF export.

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
- [Configuration](#configuration)
- [Usage Guide](#usage-guide)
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

**SERP_Intel** addresses these gaps by collapsing the workflow into a single dashboard: input targets → run analysis → review metrics → export a PDF — in minutes, not days.

---

## Our Approach

SERP_Intel follows a **configure → aggregate → visualize → recommend** pipeline:

1. **Configure** — Define the client domain, up to four competitor domains, a geographic market, and a keyword universe (typed, pasted, or uploaded via CSV).

2. **Aggregate** — For each keyword, fetch live SERP data (or deterministic mock data), extract organic ranks for all tracked domains, and classify positions into six visibility buckets.

3. **Enrich** — Batch-fetch monthly search volume, competition level, and CPC data to prioritize high-value opportunities.

4. **Visualize** — Render executive KPIs, distribution charts, bucket summary tables, and a per-keyword position matrix.

5. **Recommend** — Generate three AI-grounded insight blocks (competitive gap, SERP real estate, strategic recommendation) using Google Gemini, with a deterministic template fallback when no API key is configured.

6. **Export** — Produce a branded PDF report suitable for pitch decks and client deliverables.

The design prioritizes **speed for pitch scenarios** over deep historical tracking. Every analysis is a self-contained snapshot — ideal for prospect evaluations, quarterly business reviews, and internal strategy sessions.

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
| **Setup complexity** | Single-page app, one API route | Multi-module SaaS onboarding |

### Core advantages

1. **Pitch-first workflow** — Built for the moment an agency needs to show a prospect "here's where you stand vs. your top 3 competitors" before signing a retainer.

2. **Modern SERP awareness** — Tracks AI Overviews and Featured Snippets alongside organic ranks, reflecting how search results actually look in 2025–2026.

3. **Bucketed visibility model** — Instead of fixating on position #7 vs #9, keywords are classified into actionable tiers (Top 1, Rank 2–5, Rank 6–10, Rank 11–30, Rank 31–50, Rank 51+), making gap analysis intuitive for non-SEO stakeholders.

4. **Volume-weighted prioritization** — Search volume, competition, and CPC are attached to every keyword row so teams focus on high-impact terms first.

5. **Graceful degradation** — Mock Mode for demos, template insights when Gemini is unavailable, and clear error hints when DataForSEO credentials are missing.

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

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Browser (React 19)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐  │
│  │ ConfigLaunch │  │  Dashboard   │  │  ExportButton (jsPDF)    │  │
│  │ pad + CSV    │  │  Components  │  │  Client-side PDF gen     │  │
│  └──────┬───────┘  └──────▲───────┘  └──────────────────────────┘  │
│         │                 │                                         │
│         │    POST /api/analyze (JSON)                               │
└─────────┼─────────────────┼─────────────────────────────────────────┘
          │                 │
          ▼                 │
┌─────────────────────────────────────────────────────────────────────┐
│                    Next.js 15 App Router (Server)                   │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                   app/api/analyze/route.js                   │   │
│  │  1. Parse & validate inputs                                  │   │
│  │  2. Fetch SERP per keyword ──► DataForSEO (or mock-data.js)  │   │
│  │  3. Process ranks & SERP features ──► serp-processor.js      │   │
│  │  4. Batch search volume ──► DataForSEO                       │   │
│  │  5. Aggregate & chart data ──► serp-processor.js             │   │
│  │  6. Generate insights ──► llm-insights.js (Gemini)           │   │
│  │  7. Return unified JSON response                             │   │
│  └──────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
          │                              │
          ▼                              ▼
┌──────────────────┐          ┌──────────────────┐
│   DataForSEO     │          │  Google Gemini   │
│  SERP Live API   │          │  (optional LLM)  │
│  Search Volume   │          │                  │
└──────────────────┘          └──────────────────┘
```

### Layer responsibilities

| Layer | Location | Responsibility |
|-------|----------|---------------|
| **Presentation** | `app/page.js`, `components/` | User input, loading states, charts, tables, PDF trigger |
| **API Gateway** | `app/api/analyze/route.js` | Request validation, orchestration, error handling |
| **SERP Processing** | `lib/serp-processor.js` | Rank extraction, bucket classification, aggregation |
| **External Data** | `lib/dataforseo-client.js` | DataForSEO SERP + search volume API calls |
| **Mock Data** | `lib/mock-data.js` | Deterministic SERP/volume data for demos |
| **AI Insights** | `lib/llm-insights.js` | Gemini prompt + template fallback |
| **PDF Export** | `lib/pdf-report.js` | Branded client deliverable generation |
| **Shared Utils** | `lib/constants.js` | Domain normalization, keyword parsing, CSV import, location codes |

---

## Data Flow

```
User Input
  │
  ├─ Client domain          ──► normalizeDomain()
  ├─ Competitor domains (≤4) ──► normalizeDomain()
  ├─ Location code          ──► DataForSEO location_code
  ├─ Keywords (text/CSV)    ──► parseKeywords() / parseCsvKeywords()
  └─ Mock Mode flag         ──► Route to mock or live data
  │
  ▼
For each keyword ──────────────────────────────────────────────┐
  │                                                             │
  ├─ [Live]  fetchSerpData() ──► DataForSEO SERP Live Advanced│
  ├─ [Mock]  buildMockSerpItems() ──► Deterministic local data │
  │                                                             │
  ▼                                                             │
extractSerpItems() ──► Raw SERP items array                    │
  │                                                             │
  ▼                                                             │
processKeywordResult()                                          │
  ├─ extractOrganicRanks() ──► Best rank per tracked domain    │
  └─ extractFeatureFlags() ──► AI Overview + Featured Snippet  │
  │                                                             │
  ▼                                                             │
Keyword row: { keyword, ranks, hasAiOverview, snippetOwner }   │
  │◄────────────────────────────────────────────────────────────┘
  │
  ▼
fetchSearchVolume() (batch) ──► Volume, competition, CPC per keyword
  │
  ▼
aggregateResults()
  ├─ Bucket counts per domain (6 visibility tiers)
  ├─ Top 1 share percentages
  ├─ Total AI Overview count
  └─ Featured Snippet leaderboard
  │
  ▼
computeVolumeMetrics()
  ├─ Total monthly volume
  ├─ Average volume per keyword
  └─ Top 10 keywords by volume (chart data)
  │
  ▼
generateInsights() ──► Gemini API or template fallback
  │
  ▼
JSON Response ──► Dashboard renders charts, tables, insight cards
  │
  ▼
ExportButton ──► pdf-report.js ──► Downloadable PDF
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
| **SERP Data** | [DataForSEO](https://dataforseo.com/) | Live Google SERP + search volume |
| **AI Insights** | [Google Gemini](https://ai.google.dev/) | Strategic narrative generation |
| **Language** | JavaScript (ES Modules) | No TypeScript — fast iteration |

---

## Project Structure

```
SERP_Intel/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.js          # POST endpoint — orchestrates full analysis
│   ├── globals.css               # Tailwind base + custom styles
│   ├── layout.js                 # Root layout and metadata
│   └── page.js                   # Main dashboard page
├── components/
│   ├── ConfigLaunchpad.js        # Input form (domains, location, keywords, CSV)
│   ├── MockModeToggle.js         # Live vs. mock data switch
│   ├── MetricsRibbon.js          # Top KPI cards
│   ├── SearchVolumeChart.js      # Top keywords by volume bar chart
│   ├── DistributionChart.js      # Visibility bucket stacked chart
│   ├── BucketSummaryTable.js     # Bucket counts per domain
│   ├── KeywordDataGrid.js        # Per-keyword position matrix
│   ├── InsightCard.js            # AI-generated strategic insights
│   └── ExportButton.js           # PDF download trigger
├── lib/
│   ├── constants.js              # Shared utils, locations, keyword/CSV parsing
│   ├── dataforseo-client.js      # DataForSEO API integration
│   ├── serp-processor.js         # Rank extraction, aggregation, chart data
│   ├── mock-data.js              # Deterministic demo data generator
│   ├── llm-insights.js           # Gemini + template insight generation
│   └── pdf-report.js             # Branded PDF report builder
├── .env.example                  # Environment variable template
├── .gitignore
├── jsconfig.json                 # Path aliases (@/*)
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
- **DataForSEO account** (for live mode) — [dataforseo.com](https://dataforseo.com/)
- **Google Gemini API key** (optional, for AI insights) — [ai.google.dev](https://ai.google.dev/)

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
DATAFORSEO_LOGIN=your_login
DATAFORSEO_PASSWORD=your_password
GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL=gemini-2.0-flash
```

| Variable | Required | Description |
|----------|----------|-------------|
| `DATAFORSEO_LOGIN` | Live mode only | DataForSEO API login email |
| `DATAFORSEO_PASSWORD` | Live mode only | DataForSEO API password |
| `GEMINI_API_KEY` | Optional | Enables AI-generated insights; template fallback used if missing |
| `GEMINI_MODEL` | Optional | Gemini model ID (default: `gemini-2.0-flash`) |

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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
2. **CSV upload** — Click "Upload CSV" to import a file; first column is used as the keyword
3. **CSV with header** — Files with a `keyword`, `keywords`, `query`, or `search term` header row are auto-detected

Example CSV:

```csv
keyword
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

## Usage Guide

### Step 1 — Configure Targets

1. Enter the **client website domain** (e.g., `acme-corp.com`)
2. Add up to **4 competitor domains**
3. Select the **target geographic market**
4. Enter or upload your **keyword list**

### Step 2 — Choose Mode

- **Mock Mode ON** — Instant results with sample data (default for first run)
- **Mock Mode OFF** — Live DataForSEO queries (requires credentials in `.env`)

### Step 3 — Run Analysis

Click **Run Competitive Analysis**. The system will:

- Fetch SERP data for each keyword (up to depth 50)
- Extract organic ranks for all tracked domains
- Detect AI Overviews and Featured Snippet ownership
- Batch-fetch search volume, competition, and CPC
- Generate AI strategic insights
- Render the full dashboard

### Step 4 — Review & Export

- Review the **Executive Visualization Panel** — KPIs, charts, tables, and insights
- Click **Export PDF** in the header to download a branded client report

---

## API Reference

### `POST /api/analyze`

Runs a full competitive analysis.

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

**Success response (200):**

```json
{
  "success": true,
  "mockMode": true,
  "meta": {
    "clientDomain": "acme-corp.com",
    "competitorDomains": ["hubspot.com", "salesforce.com"],
    "locationCode": 2840,
    "locationLabel": "United States",
    "keywordCount": 2,
    "analyzedAt": "2026-07-11T09:30:00.000Z"
  },
  "metrics": {
    "top1Leader": { "label": "Client", "domain": "acme-corp.com", "count": 1 },
    "totalAiOverviews": 1,
    "snippetLeaderboard": [{ "domain": "hubspot.com", "label": "Competitor 1", "wins": 1 }],
    "volume": {
      "totalMonthlyVolume": 45000,
      "averageMonthlyVolume": 22500,
      "keywordsWithVolume": 2,
      "topKeywordByVolume": { "keyword": "best crm software", "searchVolume": 30000 },
      "volumeChartData": []
    }
  },
  "competitors": [],
  "keywordRows": [],
  "chartData": [],
  "bucketLabels": ["Top 1", "Rank 2-5", "Rank 6-10", "Rank 11-30", "Rank 31-50", "Rank 51+"],
  "bucketKeys": ["top1", "rank2to5", "rank6to10", "rank11to30", "rank31to50", "rank51plus"],
  "insights": {
    "competitiveGap": "...",
    "serpRealEstate": "...",
    "recommendation": "..."
  }
}
```

**Error responses:**

| Status | Condition |
|--------|-----------|
| 400 | Missing client URL or keywords |
| 502 | DataForSEO API failure (includes hint to enable Mock Mode) |
| 500 | Unexpected server error |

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
```

---

## Roadmap Considerations

Potential enhancements for future iterations:

- **Historical tracking** — Store snapshots over time for trend analysis
- **Parallel SERP fetching** — Reduce analysis time for large keyword sets
- **Keyword limit warnings** — Alert users when keyword count exceeds cost/time thresholds
- **Additional SERP features** — People Also Ask, Local Pack, Shopping results
- **White-label PDF branding** — Agency logo and color customization
- **Scheduled reports** — Automated weekly/monthly competitive snapshots
- **Team collaboration** — Saved analyses and shared report links

---

## Who Benefits from SERP_Intel

| Role | How They Use It |
|------|----------------|
| **Agency pitch teams** | Generate prospect competitive reports before sales calls |
| **SEO strategists** | Identify content gaps and SERP feature opportunities |
| **Account managers** | Deliver quarterly visibility reviews to retained clients |
| **Marketing directors** | Understand share-of-voice vs. competitors without reading raw rank data |
| **Business development** | Demo competitive intelligence capabilities without live API costs |
| **Consultants / freelancers** | Produce professional deliverables with minimal tooling overhead |

---

## License

Private — internal use. See repository owner for licensing terms.

---

**SERP_Intel** · On-demand competitor intelligence for agencies & pitch teams
