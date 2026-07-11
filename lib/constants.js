export const BUCKET_LABELS = [
  "Top 1",
  "Rank 2-5",
  "Rank 6-10",
  "Rank 11-30",
  "Rank 31-50",
  "Rank 51+",
];

export const BUCKET_KEYS = [
  "top1",
  "rank2to5",
  "rank6to10",
  "rank11to30",
  "rank31to50",
  "rank51plus",
];

export const CHART_COLORS = [
  "#6366f1",
  "#22d3ee",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#94a3b8",
];

export const LOCATIONS = [
  { code: 2840, label: "United States" },
  { code: 2826, label: "United Kingdom" },
  { code: 2124, label: "Canada" },
  { code: 2036, label: "Australia" },
  { code: 2276, label: "Germany" },
  { code: 2250, label: "France" },
  { code: 2356, label: "India" },
];

export function normalizeDomain(url) {
  if (!url) return "";
  let domain = url.trim().toLowerCase();
  domain = domain.replace(/^https?:\/\//, "");
  domain = domain.replace(/^www\./, "");
  domain = domain.split("/")[0];
  domain = domain.split("?")[0];
  return domain;
}

export function rankToBucket(rank) {
  if (rank === null || rank === undefined || rank > 50) return "rank51plus";
  if (rank === 1) return "top1";
  if (rank >= 2 && rank <= 5) return "rank2to5";
  if (rank >= 6 && rank <= 10) return "rank6to10";
  if (rank >= 11 && rank <= 30) return "rank11to30";
  if (rank >= 31 && rank <= 50) return "rank31to50";
  return "rank51plus";
}

export function createEmptyBuckets() {
  return {
    top1: 0,
    rank2to5: 0,
    rank6to10: 0,
    rank11to30: 0,
    rank31to50: 0,
    rank51plus: 0,
  };
}

export function createDomainState(domains) {
  const state = {};
  for (const domain of domains) {
    state[domain] = {
      buckets: createEmptyBuckets(),
      aiOverviewCount: 0,
      featuredSnippetWins: 0,
    };
  }
  return state;
}

export function parseKeywords(raw) {
  if (!raw) return [];
  return raw
    .split(/[\n,;]+/)
    .map((k) => k.trim())
    .filter(Boolean);
}

const CSV_HEADER_NAMES = new Set([
  "keyword",
  "keywords",
  "query",
  "search term",
  "search query",
  "term",
]);

function parseCsvLine(line) {
  const fields = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  fields.push(current.trim());
  return fields;
}

export function parseCsvKeywords(text) {
  if (!text) return [];

  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  if (lines.length === 0) return [];

  const rows = lines.map(parseCsvLine);
  const firstCell = rows[0][0]?.toLowerCase() ?? "";
  const hasHeader =
    rows.length > 1 && CSV_HEADER_NAMES.has(firstCell.replace(/^"|"$/g, ""));

  const dataRows = hasHeader ? rows.slice(1) : rows;
  const keywords = dataRows
    .map((row) => row[0]?.replace(/^"|"$/g, "").trim())
    .filter(Boolean);

  return [...new Set(keywords)];
}

export function formatSearchVolume(value) {
  if (value === null || value === undefined) return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

export function getLocationLabel(code) {
  const loc = LOCATIONS.find((l) => l.code === code);
  return loc?.label || `Location ${code}`;
}
