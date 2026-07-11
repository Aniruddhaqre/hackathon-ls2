import axios from "axios";

const SERP_ENDPOINT =
  "https://api.dataforseo.com/v3/serp/google/organic/live/advanced";

const SEARCH_VOLUME_ENDPOINT =
  "https://api.dataforseo.com/v3/keywords_data/google_ads/search_volume/live";

function getCredentials() {
  const login = process.env.DATAFORSEO_LOGIN;
  const password = process.env.DATAFORSEO_PASSWORD;

  if (!login || !password || login === "your_login") {
    throw new Error(
      "DataForSEO credentials not configured. Enable Mock Mode or set DATAFORSEO_LOGIN / DATAFORSEO_PASSWORD."
    );
  }

  return { login, password };
}

export async function fetchSerpData(
  keyword,
  locationCode,
  languageCode = "en"
) {
  const { login, password } = getCredentials();

  const payload = [
    {
      keyword,
      location_code: locationCode,
      language_code: languageCode,
      device: "desktop",
      os: "windows",
      depth: 50,
    },
  ];

  const response = await axios.post(SERP_ENDPOINT, payload, {
    auth: { username: login, password },
    headers: { "Content-Type": "application/json" },
    timeout: 60000,
  });

  return response.data;
}

export async function fetchSearchVolume(
  keywords,
  locationCode,
  languageCode = "en"
) {
  const { login, password } = getCredentials();

  const payload = [
    {
      keywords,
      location_code: locationCode,
      language_code: languageCode,
      search_partners: false,
    },
  ];

  const response = await axios.post(SEARCH_VOLUME_ENDPOINT, payload, {
    auth: { username: login, password },
    headers: { "Content-Type": "application/json" },
    timeout: 60000,
  });

  return parseSearchVolumeResponse(response.data);
}

export function extractSerpItems(apiResponse) {
  return apiResponse?.tasks?.[0]?.result?.[0]?.items ?? [];
}

export function parseSearchVolumeResponse(apiResponse) {
  const results = apiResponse?.tasks?.[0]?.result ?? [];
  const volumeMap = {};

  for (const item of results) {
    const key = (item.keyword || "").toLowerCase().trim();
    if (!key) continue;

    volumeMap[key] = {
      searchVolume: item.search_volume ?? null,
      competition: item.competition ?? null,
      competitionIndex: item.competition_index ?? null,
      cpc: item.cpc ?? null,
      monthlySearches: item.monthly_searches ?? [],
    };
  }

  return volumeMap;
}

export function enrichKeywordRowsWithVolume(keywordRows, volumeMap) {
  return keywordRows.map((row) => {
    const key = row.keyword.toLowerCase().trim();
    const volume = volumeMap[key] || {
      searchVolume: null,
      competition: null,
      competitionIndex: null,
      cpc: null,
      monthlySearches: [],
    };

    return { ...row, ...volume };
  });
}

export function computeVolumeMetrics(keywordRows) {
  const withVolume = keywordRows.filter((r) => r.searchVolume != null);
  const totalVolume = withVolume.reduce(
    (sum, r) => sum + (r.searchVolume || 0),
    0
  );

  const sorted = [...keywordRows].sort(
    (a, b) => (b.searchVolume || 0) - (a.searchVolume || 0)
  );

  return {
    totalMonthlyVolume: totalVolume,
    averageMonthlyVolume:
      withVolume.length > 0
        ? Math.round(totalVolume / withVolume.length)
        : 0,
    keywordsWithVolume: withVolume.length,
    topKeywordByVolume: sorted[0]
      ? {
          keyword: sorted[0].keyword,
          searchVolume: sorted[0].searchVolume,
        }
      : null,
    volumeChartData: sorted
      .filter((r) => r.searchVolume != null)
      .slice(0, 10)
      .map((r) => ({
        keyword:
          r.keyword.length > 28
            ? `${r.keyword.slice(0, 28)}…`
            : r.keyword,
        volume: r.searchVolume,
      })),
  };
}
