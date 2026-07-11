import Link from "next/link";
import { ArrowRight, BookOpen, Radar } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-600/20 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-300">
          <Radar className="h-4 w-4" />
          Built for agency pitch teams
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Pitch-ready competitive intelligence{" "}
          <span className="text-brand-400">in minutes</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          Enter a client domain, up to four competitors, and a keyword universe.
          SERP_Intel returns a full competitive dashboard — ranking buckets, SERP
          features, AI insights, and a client-ready PDF — before your next sales
          call.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-500"
          >
            Try the Tool
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/tutorial"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-8 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-slate-600 hover:text-white"
          >
            <BookOpen className="h-4 w-4" />
            See how it works
          </Link>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          No API keys required — Mock Mode works instantly
        </p>
      </div>
    </section>
  );
}
