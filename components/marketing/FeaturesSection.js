import {
  Bot,
  FileText,
  FlaskConical,
  History,
  Layers,
  Quote,
  Upload,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: Users,
    title: "Multi-competitor view",
    description:
      "Compare your client against up to 4 rivals in a single dashboard — no separate exports.",
  },
  {
    icon: Quote,
    title: "AI Overview + snippets",
    description:
      "Track zero-click SERP surfaces competitors are winning — per keyword and in aggregate.",
  },
  {
    icon: Layers,
    title: "Bucketed visibility",
    description:
      "Six actionable tiers from Top 1 to Rank 51+ — gap analysis executives understand instantly.",
  },
  {
    icon: Bot,
    title: "AI strategic insights",
    description:
      "Three narrative blocks: competitive gap, SERP real estate, and actionable recommendation.",
  },
  {
    icon: FlaskConical,
    title: "Mock Mode",
    description:
      "Demo and pitch with zero API cost — deterministic data, no credentials required.",
  },
  {
    icon: History,
    title: "Run history + PDF",
    description:
      "Every signed-in run is saved. Replay dashboards or export a branded PDF anytime.",
  },
  {
    icon: Upload,
    title: "CSV keyword import",
    description:
      "Upload keyword lists from spreadsheets — first column auto-detected with header support.",
  },
  {
    icon: FileText,
    title: "Volume-weighted matrix",
    description:
      "Search volume, competition, and CPC on every keyword row to prioritize high-impact terms.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">Everything you need for the pitch</h2>
          <p className="mt-4 text-slate-400">
            Modern SERP intelligence without the enterprise SaaS overhead.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="glass-panel p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20">
                <feature.icon className="h-5 w-5 text-brand-400" />
              </div>
              <h3 className="font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
