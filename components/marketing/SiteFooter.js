import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-xs text-slate-500">
          SERP_Intel · On-demand competitor intelligence for agencies & pitch
          teams
        </p>
        <div className="flex gap-6 text-xs text-slate-500">
          <Link href="/tutorial" className="transition hover:text-slate-300">
            Tutorial
          </Link>
          <Link href="/app" className="transition hover:text-slate-300">
            Launch App
          </Link>
        </div>
      </div>
    </footer>
  );
}
