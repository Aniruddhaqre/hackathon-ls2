"use client";

import { useRef, useState } from "react";
import {
  Globe,
  Plus,
  Trash2,
  MapPin,
  Search,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import { LOCATIONS, parseCsvKeywords } from "@/lib/constants";

const DEFAULT_KEYWORDS = `best crm software
email marketing tools
project management app
seo audit tool
content marketing strategy`;

export default function ConfigLaunchpad({ onSubmit, loading, mockMode }) {
  const [clientUrl, setClientUrl] = useState("acme-corp.com");
  const [competitors, setCompetitors] = useState([
    "hubspot.com",
    "salesforce.com",
  ]);
  const [locationCode, setLocationCode] = useState(2840);
  const [keywords, setKeywords] = useState(DEFAULT_KEYWORDS);
  const [csvStatus, setCsvStatus] = useState(null);
  const fileInputRef = useRef(null);

  const addCompetitor = () => {
    if (competitors.length < 4) {
      setCompetitors([...competitors, ""]);
    }
  };

  const removeCompetitor = (index) => {
    setCompetitors(competitors.filter((_, i) => i !== index));
  };

  const updateCompetitor = (index, value) => {
    const updated = [...competitors];
    updated[index] = value;
    setCompetitors(updated);
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvStatus(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const parsed = parseCsvKeywords(event.target?.result ?? "");
      if (parsed.length === 0) {
        setCsvStatus({ type: "error", message: "No keywords found in file." });
      } else {
        setKeywords(parsed.join("\n"));
        setCsvStatus({
          type: "success",
          message: `Loaded ${parsed.length} keyword${parsed.length === 1 ? "" : "s"} from ${file.name}`,
        });
      }
    };
    reader.onerror = () => {
      setCsvStatus({ type: "error", message: "Failed to read file." });
    };
    reader.readAsText(file);

    e.target.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      clientUrl,
      competitors: competitors.filter((c) => c.trim()),
      locationCode,
      keywords,
      mockMode,
    });
  };

  return (
    <section className="glass-panel p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/20">
          <Sparkles className="h-5 w-5 text-brand-400" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">
            Configuration Launchpad
          </h2>
          <p className="text-sm text-slate-400">
            Define targets, geography, and keyword universe
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-300">
            <Globe className="h-4 w-4 text-brand-400" />
            Client Website Domain
          </label>
          <input
            type="text"
            value={clientUrl}
            onChange={(e) => setClientUrl(e.target.value)}
            placeholder="example.com"
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Globe className="h-4 w-4 text-cyan-400" />
              Competitor Domains
              <span className="text-xs text-slate-500">(up to 4)</span>
            </label>
            {competitors.length < 4 && (
              <button
                type="button"
                onClick={addCompetitor}
                className="flex items-center gap-1 text-xs font-medium text-brand-400 hover:text-brand-300"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            )}
          </div>
          <div className="space-y-2">
            {competitors.map((comp, i) => (
              <div key={i} className="flex gap-2">
                <input
                  type="text"
                  value={comp}
                  onChange={(e) => updateCompetitor(i, e.target.value)}
                  placeholder={`competitor${i + 1}.com`}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
                {competitors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCompetitor(i)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 text-slate-400 hover:border-red-500/50 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-300">
            <MapPin className="h-4 w-4 text-emerald-400" />
            Target Location
          </label>
          <select
            value={locationCode}
            onChange={(e) => setLocationCode(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm text-white focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          >
            {LOCATIONS.map((loc) => (
              <option key={loc.code} value={loc.code}>
                {loc.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Search className="h-4 w-4 text-amber-400" />
              Keyword List
              <span className="text-xs text-slate-500">
                (one per line, comma-separated, or CSV)
              </span>
            </label>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-brand-500/50 hover:text-brand-300"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload CSV
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.txt,text/csv,text/plain"
              onChange={handleCsvUpload}
              className="hidden"
            />
          </div>
          <textarea
            value={keywords}
            onChange={(e) => {
              setKeywords(e.target.value);
              setCsvStatus(null);
            }}
            rows={6}
            placeholder="keyword one&#10;keyword two&#10;keyword three"
            required
            className="w-full resize-y rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
          {csvStatus && (
            <p
              className={`mt-1.5 text-xs ${
                csvStatus.type === "error" ? "text-red-400" : "text-emerald-400"
              }`}
            >
              {csvStatus.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Processing SERP Intelligence…
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              Run Competitive Analysis
            </>
          )}
        </button>
      </form>
    </section>
  );
}
