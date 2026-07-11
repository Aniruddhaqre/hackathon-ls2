"use client";

import { Brain, Target, Lightbulb, Map } from "lucide-react";

const INSIGHT_SECTIONS = [
  {
    key: "competitiveGap",
    title: "Competitive Gap Analysis",
    icon: Target,
    accent: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
  },
  {
    key: "serpRealEstate",
    title: "SERP Real Estate Snapshot",
    icon: Map,
    accent: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    key: "recommendation",
    title: "Strategic Recommendation",
    icon: Lightbulb,
    accent: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
];

export default function InsightCard({ insights }) {
  if (!insights) return null;

  return (
    <section className="glass-panel p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20">
          <Brain className="h-5 w-5 text-brand-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">
            AI-Grounded Insights
          </h3>
          <p className="text-sm text-slate-400">
            Competitive alignment gaps and strategic direction
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {INSIGHT_SECTIONS.map((section) => (
          <div
            key={section.key}
            data-export-insight
            className={`rounded-xl border ${section.border} ${section.bg} p-5`}
          >
            <div className="mb-3 flex items-center gap-2">
              <section.icon className={`h-4 w-4 ${section.accent}`} />
              <h4 className="text-sm font-semibold text-white">
                {section.title}
              </h4>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {insights[section.key]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
