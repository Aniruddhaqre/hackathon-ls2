"use client";

import { FlaskConical, Zap } from "lucide-react";

export default function MockModeToggle({ mockMode, onChange }) {
  return (
    <div className="flex items-center justify-between glass-panel px-5 py-3">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
            mockMode ? "bg-amber-500/20 text-amber-400" : "bg-brand-500/20 text-brand-400"
          }`}
        >
          {mockMode ? <FlaskConical className="h-5 w-5" /> : <Zap className="h-5 w-5" />}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-100">
            {mockMode ? "Mock Mode Active" : "Live API Mode"}
          </p>
          <p className="text-xs text-slate-400">
            {mockMode
              ? "Using deterministic local SERP data — no API calls"
              : "Queries DataForSEO live endpoint (requires credentials)"}
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={mockMode}
        onClick={() => onChange(!mockMode)}
        className={`relative h-7 w-12 rounded-full transition-colors ${
          mockMode ? "bg-amber-500" : "bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
            mockMode ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
