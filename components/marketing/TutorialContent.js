"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const TOC = [
  { id: "getting-started", label: "Getting started" },
  { id: "running-analysis", label: "Running an analysis" },
  { id: "kpi-ribbon", label: "KPI ribbon" },
  { id: "volume-chart", label: "Search volume chart" },
  { id: "distribution-chart", label: "Distribution chart" },
  { id: "bucket-table", label: "Bucket summary table" },
  { id: "keyword-matrix", label: "Keyword matrix" },
  { id: "ai-insights", label: "AI insight cards" },
  { id: "history", label: "History tab" },
  { id: "pdf-export", label: "PDF export" },
  { id: "examples", label: "Worked examples" },
  { id: "faq", label: "FAQ & troubleshooting" },
];

function TocNav({ className = "" }) {
  return (
    <nav className={className}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        On this page
      </p>
      <ul className="space-y-2">
        {TOC.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block text-sm text-slate-400 transition hover:text-brand-300"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function TutorialContent() {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          How to use SERP_Intel
        </h1>
        <p className="mt-4 max-w-2xl text-slate-400">
          A complete guide to running competitive analyses and interpreting every
          section of the dashboard — from configuration to pitch-ready insights.
        </p>
        <Link
          href="/app"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
        >
          Launch App
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <button
        type="button"
        onClick={() => setMobileTocOpen(!mobileTocOpen)}
        className="mb-6 flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-300 lg:hidden"
      >
        <span className="flex items-center gap-2">
          <Menu className="h-4 w-4" />
          Table of contents
        </span>
        {mobileTocOpen ? (
          <X className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </button>

      {mobileTocOpen && (
        <div className="mb-8 rounded-xl border border-slate-800 bg-slate-900/60 p-4 lg:hidden">
          <TocNav />
        </div>
      )}

      <div className="flex gap-12">
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-24">
            <TocNav />
          </div>
        </aside>

        <article className="tutorial-prose min-w-0 flex-1">
          <section id="getting-started" className="tutorial-section">
            <h2>Getting started</h2>
            <p>
              Open the{" "}
              <Link href="/app" className="text-brand-400 hover:text-brand-300">
                SERP_Intel app
              </Link>{" "}
              to begin. You can run analyses immediately without signing in, but
              signing in with Google enables automatic history saving.
            </p>

            <h3>Mock Mode vs. Live Mode</h3>
            <ul>
              <li>
                <strong>Mock Mode (default)</strong> — Uses deterministic local
                data. No DataForSEO credentials required. Ideal for demos, testing,
                and learning the dashboard.
              </li>
              <li>
                <strong>Live Mode</strong> — Queries DataForSEO for real SERP and
                search volume data. Requires <code>DATAFORSEO_LOGIN</code> and{" "}
                <code>DATAFORSEO_PASSWORD</code> in your <code>.env</code> file.
              </li>
            </ul>

            <h3>Configuration inputs</h3>
            <ol>
              <li>
                <strong>Client domain</strong> — The prospect or client you are
                analyzing (e.g., <code>acme-corp.com</code>).
              </li>
              <li>
                <strong>Competitor domains</strong> — Up to 4 rivals to compare
                side-by-side.
              </li>
              <li>
                <strong>Target location</strong> — Geographic market for SERP
                results (US, UK, Canada, etc.).
              </li>
              <li>
                <strong>Keyword list</strong> — Enter keywords one per line,
                comma-separated, or upload a CSV file (first column = keyword).
              </li>
            </ol>
          </section>

          <section id="running-analysis" className="tutorial-section">
            <h2>Running an analysis</h2>
            <ol>
              <li>Sign in with Google (optional, for history).</li>
              <li>On the <strong>New Analysis</strong> tab, fill in all fields.</li>
              <li>Choose Mock or Live mode.</li>
              <li>Click <strong>Run Competitive Analysis</strong>.</li>
              <li>Wait for the dashboard to render — typically seconds in Mock Mode, a few minutes for large live keyword sets.</li>
              <li>Review results, export PDF, or switch to History later.</li>
            </ol>

            <h3>What happens under the hood</h3>
            <p>For each keyword, SERP_Intel:</p>
            <ol>
              <li>Fetches SERP results (live or mock).</li>
              <li>Extracts organic ranks for all tracked domains.</li>
              <li>Detects AI Overview presence and Featured Snippet ownership.</li>
              <li>Batch-fetches search volume, competition, and CPC.</li>
              <li>Aggregates into visibility buckets and chart data.</li>
              <li>Generates three AI insight blocks via Gemini (or template fallback).</li>
              <li>Saves the full payload to your history if signed in.</li>
            </ol>
          </section>

          <section id="kpi-ribbon" className="tutorial-section">
            <h2>KPI ribbon</h2>
            <p>
              The four cards at the top summarize the competitive landscape at a
              glance — use these in executive summaries and pitch openers.
            </p>
            <div className="tutorial-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>What it means</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Top 1 Share of Voice</td>
                    <td>Which domain holds the most #1 positions</td>
                    <td>Identify the SERP leader; quantify dominance gap</td>
                  </tr>
                  <tr>
                    <td>Total Monthly Volume</td>
                    <td>Combined search demand of the keyword set</td>
                    <td>Size the market opportunity for the pitch</td>
                  </tr>
                  <tr>
                    <td>AI Overview Appearances</td>
                    <td>% of keywords with Google AI-generated answers</td>
                    <td>Flag zero-click risk; adjust content strategy narrative</td>
                  </tr>
                  <tr>
                    <td>Featured Snippet Leader</td>
                    <td>Domain winning the most answer boxes</td>
                    <td>Highlight who captures above-the-fold clicks</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="volume-chart" className="tutorial-section">
            <h2>Search volume chart</h2>
            <p>
              Bar chart of the top keywords by monthly search volume. Use this to
              prioritize which terms matter most commercially — a rank-51+ position
              on a 50K/mo keyword is a bigger gap than on a 200/mo term.
            </p>
            <p>
              <strong>Action:</strong> Cross-reference high-volume terms with the
              keyword matrix below to find expensive gaps (high volume + poor client
              rank).
            </p>
          </section>

          <section id="distribution-chart" className="tutorial-section">
            <h2>Distribution chart</h2>
            <p>
              Stacked percentage chart showing how each domain&apos;s keywords fall
              into visibility buckets. Quickly see whether a competitor dominates
              top positions or whether the client has mid-funnel presence.
            </p>
            <p>
              <strong>Action:</strong> If a competitor&apos;s bar is heavy in Top 1
              and Rank 2–5 while the client&apos;s is heavy in Rank 51+, lead the
              pitch with a structural visibility gap narrative.
            </p>
          </section>

          <section id="bucket-table" className="tutorial-section">
            <h2>Bucket summary table</h2>
            <p>Raw keyword counts per visibility tier:</p>
            <div className="tutorial-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Bucket</th>
                    <th>Rank range</th>
                    <th>Strategic meaning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Top 1</td>
                    <td>Position 1</td>
                    <td>Maximum visibility — defend these</td>
                  </tr>
                  <tr>
                    <td>Rank 2–5</td>
                    <td>Positions 2–5</td>
                    <td>Above-the-fold — displacement targets</td>
                  </tr>
                  <tr>
                    <td>Rank 6–10</td>
                    <td>Positions 6–10</td>
                    <td>Page-one — optimization candidates</td>
                  </tr>
                  <tr>
                    <td>Rank 11–30</td>
                    <td>Positions 11–30</td>
                    <td>Content gap signals</td>
                  </tr>
                  <tr>
                    <td>Rank 31–50</td>
                    <td>Positions 31–50</td>
                    <td>Long-tail recovery opportunities</td>
                  </tr>
                  <tr>
                    <td>Rank 51+</td>
                    <td>Unranked / beyond 50</td>
                    <td>Critical authority and content gaps</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="keyword-matrix" className="tutorial-section">
            <h2>Keyword position matrix</h2>
            <p>Per-keyword detail table sorted by search volume. Columns include:</p>
            <ul>
              <li>
                <strong>Monthly Vol.</strong> — Search demand for prioritization
              </li>
              <li>
                <strong>Competition</strong> — LOW / MEDIUM / HIGH (paid search
                proxy for difficulty)
              </li>
              <li>
                <strong>CPC</strong> — Commercial intent indicator
              </li>
              <li>
                <strong>Domain columns</strong> — Organic rank per tracked domain
                (#1–#50 or 51+)
              </li>
              <li>
                <strong>AI Overview</strong> — Whether Google shows an AI answer
              </li>
              <li>
                <strong>Snippet Owner</strong> — Which domain holds the featured
                snippet
              </li>
            </ul>
            <p>
              <strong>Action:</strong> Filter mentally for rows where the client is
              51+ but a competitor is Top 10 — these are your highest-priority content
              and authority recommendations.
            </p>
          </section>

          <section id="ai-insights" className="tutorial-section">
            <h2>AI insight cards</h2>
            <p>Three narrative blocks designed for pitch decks and strategy docs:</p>
            <ol>
              <li>
                <strong>Competitive Gap Analysis</strong> — Where competitors
                structurally dominate top-10 visibility vs. the client.
              </li>
              <li>
                <strong>SERP Real Estate Snapshot</strong> — AI Overview threat
                level and Featured Snippet capture analysis.
              </li>
              <li>
                <strong>Strategic Recommendation</strong> — Actionable next steps
                (content clusters, snippet optimization, authority building).
              </li>
            </ol>
            <p>
              Copy these directly into proposals or use as talking points on sales
              calls. They are generated by Gemini when configured, or from a
              deterministic template otherwise.
            </p>
          </section>

          <section id="history" className="tutorial-section">
            <h2>History tab</h2>
            <p>
              When signed in with Google, every completed analysis is saved
              automatically. Switch to the <strong>History</strong> tab to:
            </p>
            <ul>
              <li>Browse past runs with client, keyword count, volume, and date</li>
              <li>Click any run to restore the full dashboard snapshot</li>
              <li>Export PDF from historical runs without re-querying APIs</li>
              <li>Delete runs you no longer need</li>
            </ul>
            <p>
              Historical runs replay the exact saved data — no new API calls, no
              credit spend.
            </p>
          </section>

          <section id="pdf-export" className="tutorial-section">
            <h2>PDF export</h2>
            <p>
              Click <strong>Export PDF</strong> in the results header to download a
              branded competitive intelligence report. The PDF includes KPIs, bucket
              tables, keyword matrix, and AI insights — ready to attach to a
              proposal or share with stakeholders.
            </p>
          </section>

          <section id="examples" className="tutorial-section">
            <h2>Worked examples</h2>

            <h3>Example 1: Content gap priority</h3>
            <p>
              Your client ranks <strong>51+</strong> on 12 keywords with a combined
              monthly volume of 85,000 searches. Competitor 1 holds Top 1 on 8 of
              those terms. The AI insight card flags a structural top-10 gap.
            </p>
            <p>
              <strong>Pitch angle:</strong> &quot;You are invisible on $85K/mo of
              high-intent demand. Here are the 12 terms where [Competitor] owns page
              one — and our recommended content cluster to close the gap.&quot;
            </p>

            <h3>Example 2: SERP feature opportunity</h3>
            <p>
              AI Overviews appear on 40% of your keyword set. The client holds zero
              Featured Snippets while Competitor 2 wins 6. The SERP Real Estate
              insight card highlights zero-click compression.
            </p>
            <p>
              <strong>Pitch angle:</strong> &quot;Google is answering 40% of these
              queries directly. We need FAQ schema and snippet-formatted content on
              these 6 terms where [Competitor 2] currently captures the answer
              box.&quot;
            </p>
          </section>

          <section id="faq" className="tutorial-section">
            <h2>FAQ & troubleshooting</h2>

            <h3>Analysis failed — DataForSEO error</h3>
            <p>
              Enable <strong>Mock Mode</strong> to continue without credentials, or
              verify <code>DATAFORSEO_LOGIN</code> and{" "}
              <code>DATAFORSEO_PASSWORD</code> in your <code>.env</code> file.
            </p>

            <h3>History not saving</h3>
            <p>
              Sign in with Google before or after running an analysis. Guest runs
              are not persisted. Ensure Supabase env vars are configured — see the
              README Supabase Setup section.
            </p>

            <h3>AI insights look generic</h3>
            <p>
              Add a <code>GEMINI_API_KEY</code> to your <code>.env</code> for
              LLM-generated insights. Without it, template-based insights are used
              automatically.
            </p>

            <h3>Sign in button disabled</h3>
            <p>
              Configure <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in your environment.
            </p>
          </section>

          <div className="mt-12 rounded-xl border border-brand-500/30 bg-brand-500/5 p-8 text-center">
            <p className="text-lg font-semibold text-white">
              Ready to run your first analysis?
            </p>
            <Link
              href="/app"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
            >
              Launch App
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
