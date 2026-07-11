import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="glass-panel border-brand-500/30 bg-brand-500/5 p-10 text-center sm:p-14">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to win the next pitch?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            Run your first competitive analysis in Mock Mode — no setup, no API
            keys, no credit card. See the full dashboard in under a minute.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/app"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
            >
              Try the Tool
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tutorial"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
            >
              <BookOpen className="h-4 w-4" />
              Read the tutorial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
