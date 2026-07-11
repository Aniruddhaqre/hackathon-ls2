"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Globe,
  History,
  Loader2,
  LogIn,
  MapPin,
  Search,
  Trash2,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import AnalysisResults from "@/components/AnalysisResults";
import { formatSearchVolume } from "@/lib/constants";

export default function HistoryPanel({ onRunLoaded }) {
  const { user, loading: authLoading, signInWithGoogle } = useAuth();
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRun, setSelectedRun] = useState(null);
  const [loadingRunId, setLoadingRunId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchHistory = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/history");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to load history.");
      }

      setRuns(data.runs ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchHistory();
    } else {
      setRuns([]);
      setSelectedRun(null);
    }
  }, [user, fetchHistory]);

  const loadRun = async (runId) => {
    setLoadingRunId(runId);
    setError(null);

    try {
      const response = await fetch(`/api/history/${runId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to load run.");
      }

      setSelectedRun(data);
      onRunLoaded?.(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingRunId(null);
    }
  };

  const deleteRun = async (runId, event) => {
    event.stopPropagation();

    if (!confirm("Delete this analysis run from your history?")) return;

    setDeletingId(runId);
    setError(null);

    try {
      const response = await fetch(`/api/history/${runId}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete run.");
      }

      setRuns((prev) => prev.filter((run) => run.id !== runId));
      if (selectedRun?.id === runId) {
        setSelectedRun(null);
        onRunLoaded?.(null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20">
        <Loader2 className="h-8 w-8 animate-spin text-brand-400" />
        <p className="text-sm text-slate-400">Loading account…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="glass-panel flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
        <History className="h-12 w-12 text-slate-600" />
        <div>
          <h3 className="text-lg font-semibold text-white">Sign in to view history</h3>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Your analysis runs — including full API results and AI insights — are
            saved automatically when signed in with Google.
          </p>
        </div>
        <button
          type="button"
          onClick={signInWithGoogle}
          className="flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
        >
          <LogIn className="h-4 w-4" />
          Sign in with Google
        </button>
      </div>
    );
  }

  if (selectedRun) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedRun(null);
              onRunLoaded?.(null);
            }}
            className="flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to history
          </button>
          <p className="text-xs text-slate-500">
            Saved {new Date(selectedRun.createdAt).toLocaleString()}
          </p>
        </div>

        <AnalysisResults
          results={selectedRun.results}
          historyLabel="Historical Analysis"
          subtitle="Complete dashboard snapshot from a previous run"
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Analysis History</h2>
          <p className="text-sm text-slate-400">
            {runs.length} saved run{runs.length === 1 ? "" : "s"} · click to view full dashboard
          </p>
        </div>
        <button
          type="button"
          onClick={fetchHistory}
          disabled={loading}
          className="text-xs font-medium text-brand-400 hover:text-brand-300 disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center gap-3 py-16">
          <Loader2 className="h-8 w-8 animate-spin text-brand-400" />
          <p className="text-sm text-slate-400">Loading your history…</p>
        </div>
      )}

      {!loading && runs.length === 0 && (
        <div className="glass-panel flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <History className="h-10 w-10 text-slate-600" />
          <p className="text-sm text-slate-400">
            No saved runs yet. Run an analysis while signed in and it will appear here.
          </p>
        </div>
      )}

      {!loading && runs.length > 0 && (
        <div className="grid gap-3">
          {runs.map((run) => (
            <div
              key={run.id}
              role="button"
              tabIndex={0}
              onClick={() => loadRun(run.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  loadRun(run.id);
                }
              }}
              className="glass-panel group flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left transition hover:border-brand-500/30 hover:bg-slate-800/40"
            >
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Globe className="h-4 w-4 shrink-0 text-brand-400" />
                  <span className="font-semibold text-white">
                    {run.clientDomain}
                  </span>
                  {run.mockMode && (
                    <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs text-amber-400">
                      Mock
                    </span>
                  )}
                  {loadingRunId === run.id && (
                    <Loader2 className="h-4 w-4 animate-spin text-brand-400" />
                  )}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Search className="h-3 w-3" />
                    {run.keywordCount} keywords
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {run.locationLabel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(run.createdAt).toLocaleString()}
                  </span>
                </div>

                {run.competitorDomains?.length > 0 && (
                  <p className="truncate text-xs text-slate-500">
                    vs {run.competitorDomains.join(", ")}
                  </p>
                )}

                <div className="flex flex-wrap gap-3 text-xs">
                  {run.totalMonthlyVolume != null && (
                    <span className="rounded-lg bg-violet-500/10 px-2 py-1 text-violet-300">
                      {formatSearchVolume(run.totalMonthlyVolume)}/mo volume
                    </span>
                  )}
                  {run.top1Leader && (
                    <span className="rounded-lg bg-amber-500/10 px-2 py-1 text-amber-300">
                      Top 1 leader: {run.top1Leader}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => deleteRun(run.id, e)}
                disabled={deletingId === run.id}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-500 opacity-0 transition group-hover:opacity-100 hover:border-red-500/50 hover:text-red-400 disabled:opacity-50"
                aria-label="Delete run"
              >
                {deletingId === run.id ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
