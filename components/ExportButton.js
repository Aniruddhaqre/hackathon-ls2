"use client";

import { FileDown } from "lucide-react";
import { generatePdfReport } from "@/lib/pdf-report";

export default function ExportButton({ results, disabled }) {
  const handleExport = async () => {
    if (!results) return;
    await generatePdfReport(results);
  };

  return (
    <button
      type="button"
      onClick={handleExport}
      disabled={disabled}
      className="no-print flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-brand-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      <FileDown className="h-4 w-4" />
      Export Full Report
    </button>
  );
}
