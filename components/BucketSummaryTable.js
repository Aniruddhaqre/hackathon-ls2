"use client";

import { BarChart3 } from "lucide-react";
import { BUCKET_LABELS, BUCKET_KEYS } from "@/lib/constants";

export default function BucketSummaryTable({ competitors }) {
  if (!competitors?.length) return null;

  return (
    <section className="glass-panel overflow-hidden" data-export-buckets>
      <div className="border-b border-slate-800 px-6 py-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-brand-400" />
          <h3 className="text-base font-semibold text-white">
            Ranking Bucket Summary
          </h3>
        </div>
        <p className="mt-1 text-sm text-slate-400">
          Keyword counts per visibility category by domain
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/80">
              <th className="px-4 py-3 font-medium text-slate-400">Domain</th>
              {BUCKET_LABELS.map((label) => (
                <th key={label} className="px-4 py-3 font-medium text-slate-400">
                  {label}
                </th>
              ))}
              <th className="px-4 py-3 font-medium text-slate-400">Top 1 %</th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((c) => (
              <tr
                key={c.domain}
                className="border-b border-slate-800/60 hover:bg-slate-800/30"
              >
                <td className="px-4 py-3">
                  <div className="font-medium text-white">{c.label}</div>
                  <div className="text-xs text-slate-500">{c.domain}</div>
                </td>
                {BUCKET_KEYS.map((key) => (
                  <td key={key} className="px-4 py-3 text-center text-slate-300">
                    {c.buckets[key]}
                  </td>
                ))}
                <td className="px-4 py-3 text-center font-semibold text-amber-400">
                  {c.top1Share}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
