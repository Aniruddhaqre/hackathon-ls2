"use client";

import { useRef, useState } from "react";
import { Radar, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import MockModeToggle from "@/components/MockModeToggle";
import ConfigLaunchpad from "@/components/ConfigLaunchpad";
import MetricsRibbon from "@/components/MetricsRibbon";
import SearchVolumeChart from "@/components/SearchVolumeChart";
import DistributionChart from "@/components/DistributionChart";
import BucketSummaryTable from "@/components/BucketSummaryTable";
import KeywordDataGrid from "@/components/KeywordDataGrid";
import InsightCard from "@/components/InsightCard";
import ExportButton from "@/components/ExportButton";

export default function HomePage() {
  const [mockMode, setMockMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const resultsRef = useRef(null);

  const handleAnalyze = async (formData) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.hint || "Analysis failed.");
      }

      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      <header className="no-print border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 shadow-lg shadow-brand-600/30">
              <Radar className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                SERP_Intel
              </h1>
              <p className="text-xs text-slate-400">
                Competitor Intelligence Dashboard
              </p>
            </div>
          </div>

          {results && (
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 text-xs text-slate-400 sm:flex">
                <Clock className="h-3.5 w-3.5" />
                {new Date(results.meta.analyzedAt).toLocaleString()}
              </span>
              <ExportButton results={results} disabled={!results} />
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="no-print">
          <MockModeToggle mockMode={mockMode} onChange={setMockMode} />
        </div>

        <div className="no-print">
          <ConfigLaunchpad
            onSubmit={handleAnalyze}
            loading={loading}
            mockMode={mockMode}
          />
        </div>

        {error && (
          <div className="no-print flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
            <div>
              <p className="text-sm font-medium text-red-300">Analysis Error</p>
              <p className="mt-1 text-sm text-red-400/80">{error}</p>
            </div>
          </div>
        )}

        {loading && (
          <div className="no-print flex flex-col items-center justify-center gap-4 py-16">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
            <p className="text-sm text-slate-400">
              Aggregating SERP positions across keyword universe…
            </p>
          </div>
        )}

        {results && !loading && (
          <div ref={resultsRef} className="print-area space-y-6">
            <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-sm font-medium text-emerald-300">
                  Analysis Complete
                  {results.mockMode && (
                    <span className="ml-2 rounded-full bg-amber-500/20 px-2 py-0.5 text-xs text-amber-400">
                      Mock Data
                    </span>
                  )}
                </p>
                <p className="text-xs text-emerald-400/70" data-export-meta>
                  Client: {results.meta.clientDomain} ·{" "}
                  {results.meta.keywordCount} keywords ·{" "}
                  {results.meta.locationLabel} · Total volume{" "}
                  {results.metrics?.volume?.totalMonthlyVolume?.toLocaleString() || 0}
                  /mo
                </p>
              </div>
            </div>

            <section className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Executive Visualization Panel
                </h2>
                <p className="text-sm text-slate-400">
                  Live competitive footprint across visibility buckets
                </p>
              </div>

              <MetricsRibbon
                metrics={results.metrics}
                totalKeywords={results.meta.keywordCount}
              />

              <SearchVolumeChart
                volumeMetrics={results.metrics.volume}
                keywordRows={results.keywordRows}
              />

              <DistributionChart chartData={results.chartData} />

              <BucketSummaryTable competitors={results.competitors} />

              <KeywordDataGrid
                keywordRows={results.keywordRows}
                competitors={results.competitors}
              />

              <div data-export-insights>
                <InsightCard insights={results.insights} />
              </div>
            </section>
          </div>
        )}

        {!results && !loading && !error && (
          <div className="no-print flex flex-col items-center justify-center gap-3 py-20 text-center">
            <Radar className="h-12 w-12 text-slate-700" />
            <p className="text-sm text-slate-500">
              Configure your targets above and run analysis to generate
              intelligence.
            </p>
          </div>
        )}
      </main>

      <footer className="no-print border-t border-slate-800/60 py-6 text-center text-xs text-slate-600">
        SERP_Intel · On-demand competitor intelligence for agencies & pitch
        teams
      </footer>
    </div>
  );
}
