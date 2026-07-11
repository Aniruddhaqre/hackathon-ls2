"use client";

import { Trophy, Bot, Quote, TrendingUp } from "lucide-react";
import { formatSearchVolume } from "@/lib/constants";

export default function MetricsRibbon({ metrics, totalKeywords }) {
  if (!metrics) return null;

  const { top1Leader, totalAiOverviews, snippetLeaderboard, volume } = metrics;

  const cards = [
    {
      icon: Trophy,
      label: "Top 1 Share of Voice",
      value: top1Leader
        ? `${top1Leader.label}: ${top1Leader.count}`
        : "—",
      sub: totalKeywords
        ? `${Math.round(((top1Leader?.count || 0) / totalKeywords) * 100)}% of keywords`
        : "",
      accent: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      icon: TrendingUp,
      label: "Total Monthly Volume",
      value: formatSearchVolume(volume?.totalMonthlyVolume ?? 0),
      sub: volume?.averageMonthlyVolume
        ? `Avg ${formatSearchVolume(volume.averageMonthlyVolume)} / keyword`
        : "Search volume data",
      accent: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      icon: Bot,
      label: "AI Overview Appearances",
      value: totalAiOverviews,
      sub: totalKeywords
        ? `${Math.round((totalAiOverviews / totalKeywords) * 100)}% of keyword set`
        : "",
      accent: "text-cyan-400",
      bg: "bg-cyan-500/10",
    },
    {
      icon: Quote,
      label: "Featured Snippet Leader",
      value: snippetLeaderboard?.[0]
        ? `${snippetLeaderboard[0].label}`
        : "None",
      sub: snippetLeaderboard?.[0]
        ? `${snippetLeaderboard[0].wins} snippet wins`
        : "0 wins detected",
      accent: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="glass-panel flex items-start gap-4 p-5"
        >
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.bg}`}
          >
            <card.icon className={`h-5 w-5 ${card.accent}`} />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {card.label}
            </p>
            <p className="mt-1 text-xl font-bold text-white">{card.value}</p>
            <p className="mt-0.5 text-xs text-slate-400">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
