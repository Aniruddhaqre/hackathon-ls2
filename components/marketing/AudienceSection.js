import { Briefcase, LineChart, Megaphone, Search } from "lucide-react";

const ROLES = [
  {
    icon: Megaphone,
    title: "Agency pitch teams",
    description:
      "Generate prospect competitive reports before sales calls and replay past pitch analyses from History.",
  },
  {
    icon: Search,
    title: "SEO strategists",
    description:
      "Identify content gaps, SERP feature opportunities, and bucket-level visibility weaknesses.",
  },
  {
    icon: Briefcase,
    title: "Account managers",
    description:
      "Deliver quarterly visibility reviews to retained clients with one-click PDF exports.",
  },
  {
    icon: LineChart,
    title: "Marketing directors",
    description:
      "Understand share-of-voice vs. competitors without reading raw rank spreadsheets.",
  },
];

export default function AudienceSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-heading">Built for the people who pitch</h2>
          <p className="mt-4 text-slate-400">
            Whether you are winning new business or defending a retainer, SERP_Intel
            speaks your language.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {ROLES.map((role) => (
            <div key={role.title} className="glass-panel p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10">
                <role.icon className="h-5 w-5 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-white">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
