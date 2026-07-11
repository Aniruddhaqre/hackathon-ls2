"use client";

import { forwardRef } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import MetricsRibbon from "@/components/MetricsRibbon";
import SearchVolumeChart from "@/components/SearchVolumeChart";
import DistributionChart from "@/components/DistributionChart";
import BucketSummaryTable from "@/components/BucketSummaryTable";
import KeywordDataGrid from "@/components/KeywordDataGrid";
import InsightCard from "@/components/InsightCard";
import ExportButton from "@/components/ExportButton";

const AnalysisResults = forwardRef(function AnalysisResults(
  {
    results,
    showExport = true,
    showHeader = true,
    title = "Executive Visualization Panel",
    subtitle = "Live competitive footprint across visibility buckets",
    historyLabel,
  },
  ref
) {
  if (!results) return null;

  const analyzedAt = results.meta?.analyzedAt;

  return (
    <div ref={ref} className="print-area space-y-6">
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-emerald-300">
                {historyLabel || "Analysis Complete"}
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
                {results.metrics?.volume?.totalMonthlyVolume?.toLocaleString() ||
                  0}
                /mo
              </p>
            </div>
          </div>

          {showExport && (
            <div className="flex items-center gap-3">
              {analyzedAt && (
                <span className="hidden items-center gap-1.5 text-xs text-slate-400 sm:flex">
                  <Clock className="h-3.5 w-3.5" />
                  {new Date(analyzedAt).toLocaleString()}
                </span>
              )}
              <ExportButton results={results} disabled={!results} />
            </div>
          )}
        </div>
      )}

      <section className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="text-sm text-slate-400">{subtitle}</p>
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
  );
});

export default AnalysisResults;
