"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { BUCKET_LABELS } from "@/lib/constants";

const COLORS = [
  "#6366f1",
  "#22d3ee",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#94a3b8",
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm shadow-xl">
      <p className="mb-2 font-semibold text-white">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }}>
          {entry.dataKey}: {entry.value}%
        </p>
      ))}
    </div>
  );
}

export default function DistributionChart({ chartData }) {
  if (!chartData?.length) return null;

  return (
    <section className="glass-panel p-6">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-white">
          Visibility Distribution
        </h3>
        <p className="text-sm text-slate-400">
          Stacked ranking footprint by competitor (% of keyword set)
        </p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 20, left: 20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={100}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: "#94a3b8" }} />
            {BUCKET_LABELS.map((label, i) => (
              <Bar
                key={label}
                dataKey={label}
                stackId="visibility"
                fill={COLORS[i]}
                radius={
                  i === BUCKET_LABELS.length - 1 ? [0, 4, 4, 0] : [0, 0, 0, 0]
                }
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
