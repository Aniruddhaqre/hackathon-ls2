import {
  BarChart3,
  Brain,
  Database,
  FileDown,
  Search,
  Settings,
} from "lucide-react";

const STEPS = [
  {
    icon: Settings,
    title: "Configure",
    description:
      "Set client domain, up to 4 competitors, geography, and keywords — type, paste, or upload CSV.",
  },
  {
    icon: Search,
    title: "Aggregate",
    description:
      "Fetch live SERP data per keyword, extract organic ranks, and classify into six visibility buckets.",
  },
  {
    icon: BarChart3,
    title: "Visualize",
    description:
      "Executive KPIs, distribution charts, bucket tables, and a per-keyword position matrix.",
  },
  {
    icon: Brain,
    title: "Recommend",
    description:
      "AI-generated competitive gap, SERP real estate, and strategic recommendation cards.",
  },
  {
    icon: FileDown,
    title: "Export",
    description:
      "One-click branded PDF report ready for pitch decks and client deliverables.",
  },
  {
    icon: Database,
    title: "Persist",
    description:
      "Sign in with Google to auto-save every run — replay full dashboards from History anytime.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">How it works</h2>
          <p className="mt-4 text-slate-400">
            From keyword list to client-ready intelligence in one pipeline.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="glass-panel relative p-6">
              <span className="absolute right-4 top-4 text-xs font-bold text-slate-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20">
                <step.icon className="h-5 w-5 text-brand-400" />
              </div>
              <h3 className="font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
