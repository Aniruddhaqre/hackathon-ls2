"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { formatSearchVolume } from "@/lib/constants";

function VolumeTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm shadow-xl">
      <p className="font-medium text-white">{payload[0].payload.fullKeyword}</p>
      <p className="text-cyan-400">
        {formatSearchVolume(payload[0].value)} / month
      </p>
    </div>
  );
}

export default function SearchVolumeChart({ volumeMetrics, keywordRows }) {
  if (!volumeMetrics?.volumeChartData?.length) return null;

  const chartData = volumeMetrics.volumeChartData.map((item, i) => ({
    ...item,
    fullKeyword:
      keywordRows.find(
        (r) =>
          r.keyword.startsWith(item.keyword.replace("…", "")) ||
          r.keyword === item.keyword
      )?.keyword || item.keyword,
    fill: `hsl(${210 + i * 12}, 70%, ${55 - i * 2}%)`,
  }));

  return (
    <section className="glass-panel p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15">
          <TrendingUp className="h-5 w-5 text-cyan-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">
            Search Volume Landscape
          </h3>
          <p className="text-sm text-slate-400">
            Top keywords by estimated monthly search volume
          </p>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              type="number"
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              tickFormatter={(v) => formatSearchVolume(v)}
            />
            <YAxis
              type="category"
              dataKey="keyword"
              width={160}
              tick={{ fill: "#94a3b8", fontSize: 11 }}
            />
            <Tooltip content={<VolumeTooltip />} />
            <Bar dataKey="volume" fill="#22d3ee" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
