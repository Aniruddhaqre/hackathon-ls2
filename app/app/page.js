"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Radar, AlertCircle, History, Sparkles, ArrowLeft } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import AuthButton from "@/components/AuthButton";
import MockModeToggle from "@/components/MockModeToggle";
import ConfigLaunchpad from "@/components/ConfigLaunchpad";
import AnalysisResults from "@/components/AnalysisResults";
import HistoryPanel from "@/components/HistoryPanel";

const TABS = [
  { id: "analyze", label: "New Analysis", icon: Sparkles },
  { id: "history", label: "History", icon: History },
];

export default function ToolPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("analyze");
  const [mockMode, setMockMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const [savedNotice, setSavedNotice] = useState(null);
  const resultsRef = useRef(null);

  const handleAnalyze = async (formData) => {
    setLoading(true);
    setError(null);
    setResults(null);
    setSavedNotice(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.hint || "Analysis failed.");
      }

      setResults(data);

      if (data.savedToHistory) {
        setSavedNotice("Run saved to your history.");
      } else if (user) {
        setSavedNotice("Analysis complete. History save may have failed — check the History tab.");
      } else {
        setSavedNotice("Sign in with Google to save this run to your history.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      <header className="no-print border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden items-center gap-1 text-xs text-slate-500 transition hover:text-slate-300 sm:flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 shadow-lg shadow-brand-600/30">
              <Radar className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                SERP_Intel
              </h1>
              <p className="text-xs text-slate-400">
                Competitor Intelligence Dashboard
              </p>
            </div>
          </div>

          <AuthButton />
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <div className="no-print flex gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "analyze" && (
          <>
            <div className="no-print">
              <MockModeToggle mockMode={mockMode} onChange={setMockMode} />
            </div>

            <div className="no-print">
              <ConfigLaunchpad
                onSubmit={handleAnalyze}
                loading={loading}
                mockMode={mockMode}
              />
            </div>

            {error && (
              <div className="no-print flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                <div>
                  <p className="text-sm font-medium text-red-300">Analysis Error</p>
                  <p className="mt-1 text-sm text-red-400/80">{error}</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="no-print flex flex-col items-center justify-center gap-4 py-16">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
                <p className="text-sm text-slate-400">
                  Aggregating SERP positions across keyword universe…
                </p>
              </div>
            )}

            {savedNotice && !loading && results && (
              <div className="no-print rounded-xl border border-brand-500/30 bg-brand-500/10 px-4 py-3 text-sm text-brand-200">
                {savedNotice}
              </div>
            )}

            {results && !loading && (
              <AnalysisResults ref={resultsRef} results={results} />
            )}

            {!results && !loading && !error && (
              <div className="no-print flex flex-col items-center justify-center gap-3 py-20 text-center">
                <Radar className="h-12 w-12 text-slate-700" />
                <p className="text-sm text-slate-500">
                  Configure your targets above and run analysis to generate
                  intelligence.
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === "history" && (
          <div className="no-print">
            <HistoryPanel
              onRunLoaded={(historicalResults) => {
                if (historicalResults) {
                  setResults(historicalResults);
                }
              }}
            />
          </div>
        )}
      </main>

      <footer className="no-print border-t border-slate-800/60 py-6 text-center text-xs text-slate-600">
        SERP_Intel · On-demand competitor intelligence for agencies & pitch teams
      </footer>
    </div>
  );
}
