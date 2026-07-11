"use client";

import { TableProperties, Sparkles } from "lucide-react";
import { formatSearchVolume } from "@/lib/constants";

function CompetitionBadge({ level }) {
  if (!level) return <span className="text-xs text-slate-500">—</span>;

  const colors = {
    LOW: "bg-emerald-500/15 text-emerald-400",
    MEDIUM: "bg-amber-500/15 text-amber-400",
    HIGH: "bg-rose-500/15 text-rose-400",
  };

  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors[level] || "bg-slate-700/50 text-slate-400"}`}
    >
      {level}
    </span>
  );
}

export default function KeywordDataGrid({ keywordRows, competitors }) {
  if (!keywordRows?.length) return null;

  const sortedRows = [...keywordRows].sort(
    (a, b) => (b.searchVolume || 0) - (a.searchVolume || 0)
  );

  return (
    <section className="glass-panel overflow-hidden" data-export-keywords>
      <div className="border-b border-slate-800 px-6 py-4">
        <div className="flex items-center gap-2">
          <TableProperties className="h-4 w-4 text-brand-400" />
          <h3 className="text-base font-semibold text-white">
            Keyword Position Matrix
          </h3>
        </div>
        <p className="mt-1 text-sm text-slate-400">
          Per-keyword search volume, organic ranks, and SERP feature flags
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/80">
              <th className="px-4 py-3 font-medium text-slate-400">Keyword</th>
              <th className="px-4 py-3 font-medium text-slate-400">
                Monthly Vol.
              </th>
              <th className="px-4 py-3 font-medium text-slate-400">
                Competition
              </th>
              <th className="px-4 py-3 font-medium text-slate-400">CPC</th>
              {competitors.map((c) => (
                <th
                  key={c.domain}
                  className="px-4 py-3 font-medium text-slate-400"
                >
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3 font-medium text-slate-400">
                AI Overview
              </th>
              <th className="px-4 py-3 font-medium text-slate-400">
                Snippet Owner
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row) => (
              <tr
                key={row.keyword}
                className="border-b border-slate-800/60 hover:bg-slate-800/30"
              >
                <td className="px-4 py-3 font-medium text-white">
                  {row.keyword}
                </td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-violet-300">
                    {formatSearchVolume(row.searchVolume)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <CompetitionBadge level={row.competition} />
                </td>
                <td className="px-4 py-3 text-slate-300">
                  {row.cpc != null ? `$${row.cpc.toFixed(2)}` : "—"}
                </td>
                {competitors.map((c) => {
                  const rank = row.ranks[c.domain];
                  return (
                    <td key={c.domain} className="px-4 py-3">
                      <RankBadge rank={rank} />
                    </td>
                  );
                })}
                <td className="px-4 py-3">
                  {row.hasAiOverview ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2 py-0.5 text-xs font-medium text-cyan-400">
                      <Sparkles className="h-3 w-3" />
                      Yes
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-slate-300">
                  {row.featuredSnippetOwner || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RankBadge({ rank }) {
  if (rank === null || rank === undefined || rank > 50) {
    return (
      <span className="rounded-full bg-slate-700/50 px-2.5 py-0.5 text-xs text-slate-500">
        51+
      </span>
    );
  }

  let color = "bg-slate-700/50 text-slate-300";
  if (rank === 1) color = "bg-amber-500/20 text-amber-400";
  else if (rank <= 5) color = "bg-brand-500/20 text-brand-300";
  else if (rank <= 10) color = "bg-cyan-500/20 text-cyan-300";
  else if (rank <= 30) color = "bg-emerald-500/20 text-emerald-300";
  else color = "bg-slate-600/30 text-slate-400";

  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`}>
      #{rank}
    </span>
  );
}
