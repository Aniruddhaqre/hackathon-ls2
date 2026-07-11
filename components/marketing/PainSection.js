import {
  Clock,
  Layers,
  MessageSquareWarning,
  Puzzle,
  SearchX,
  TableProperties,
  Wallet,
} from "lucide-react";

const PAINS = [
  {
    icon: Puzzle,
    title: "Fragmented tooling",
    description:
      "Analysts jump between rank trackers, keyword tools, and spreadsheets — losing hours per report.",
  },
  {
    icon: Clock,
    title: "1–2 day turnaround",
    description:
      "Building a competitive visibility report for a prospect can take days before a pitch.",
  },
  {
    icon: SearchX,
    title: "SERP blind spots",
    description:
      "Traditional rank reports ignore AI Overviews and Featured Snippets — the fastest-growing zero-click surfaces.",
  },
  {
    icon: MessageSquareWarning,
    title: "Weak executive narrative",
    description:
      "Raw rank tables don't translate into strategic recommendations stakeholders can act on.",
  },
  {
    icon: Wallet,
    title: "High demo cost",
    description:
      "Running live API queries during sales demos burns credits and requires credentials on every machine.",
  },
  {
    icon: TableProperties,
    title: "No unified competitive view",
    description:
      "Comparing one client against 3–4 competitors across dozens of keywords means manual pivot tables.",
  },
  {
    icon: Layers,
    title: "Lost analysis work",
    description:
      "One-off pitch reports disappear after the browser tab closes — no persistent record of past analyses.",
  },
];

export default function PainSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">Sound familiar?</h2>
          <p className="mt-4 text-slate-400">
            You have a prospect call tomorrow. The client wants to know how they
            stack up against three competitors across fifty keywords. Your team
            opens four tabs, exports three CSVs, and starts building a
            spreadsheet.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAINS.map((pain) => (
            <div
              key={pain.title}
              className="glass-panel p-6 transition hover:border-red-500/20"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10">
                <pain.icon className="h-5 w-5 text-red-400" />
              </div>
              <h3 className="font-semibold text-white">{pain.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {pain.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
