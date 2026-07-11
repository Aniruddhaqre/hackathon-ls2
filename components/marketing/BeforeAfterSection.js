import { Check, X } from "lucide-react";

const MANUAL = [
  "4–6 hours collecting ranks across 50 keywords × 5 domains",
  "2–3 hours manually checking AI Overviews and snippets",
  "1–2 hours writing the competitive summary",
  "30–60 minutes formatting a client PDF",
  "Re-run all queries to revisit a past pitch analysis",
];

const SERP_INTEL = [
  "2–5 minutes for full SERP aggregation (live API)",
  "Automatic SERP feature detection per keyword",
  "~5 seconds for AI-generated strategic insights",
  "One-click PDF export",
  "Instant replay from History tab — no re-query",
];

const STATS = [
  { value: "~95%", label: "faster rank collection" },
  { value: "100%", label: "SERP feature automation" },
  { value: "Instant", label: "client-ready PDF" },
];

export default function BeforeAfterSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">The old way vs. SERP_Intel</h2>
          <p className="mt-4 text-slate-400">
            Stop stitching together exports. Get one dashboard that tells the
            whole story.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel border-red-500/20 p-8">
            <h3 className="mb-6 text-lg font-semibold text-red-300">
              Manual workflow
            </h3>
            <ul className="space-y-4">
              {MANUAL.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-400">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel border-emerald-500/20 p-8">
            <h3 className="mb-6 text-lg font-semibold text-emerald-300">
              With SERP_Intel
            </h3>
            <ul className="space-y-4">
              {SERP_INTEL.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="glass-panel p-6 text-center">
              <p className="text-3xl font-bold text-brand-400">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
