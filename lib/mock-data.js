import { normalizeDomain } from "./constants";

function seededHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateRank(keyword, domain, index) {
  const hash = seededHash(`${keyword}:${domain}:${index}`);
  const roll = hash % 100;
  if (roll < 8) return 1;
  if (roll < 22) return 2 + (hash % 4);
  if (roll < 38) return 6 + (hash % 5);
  if (roll < 58) return 11 + (hash % 20);
  if (roll < 75) return 31 + (hash % 20);
  return null;
}

function shouldHaveAiOverview(keyword) {
  return seededHash(keyword + ":ai") % 3 === 0;
}

function pickSnippetOwner(keyword, domains) {
  if (seededHash(keyword + ":snippet") % 4 !== 0) return null;
  const idx = seededHash(keyword) % domains.length;
  return domains[idx];
}

export function buildMockSerpItems(keyword, trackedDomains) {
  const items = [];
  let position = 1;

  const rankedDomains = trackedDomains
    .map((domain, i) => ({
      domain,
      rank: generateRank(keyword, domain, i),
    }))
    .filter((d) => d.rank !== null)
    .sort((a, b) => a.rank - b.rank);

  const fillerDomains = [
    "wikipedia.org",
    "reddit.com",
    "youtube.com",
    "amazon.com",
    "forbes.com",
    "medium.com",
    "quora.com",
    "linkedin.com",
    "hubspot.com",
    "moz.com",
  ];

  if (shouldHaveAiOverview(keyword)) {
    items.push({
      type: "ai_overview",
      rank_absolute: 0,
      title: `AI Overview for "${keyword}"`,
      description: "Synthesized answer from multiple sources.",
    });
  }

  const snippetOwner = pickSnippetOwner(keyword, trackedDomains);
  if (snippetOwner) {
    items.push({
      type: "featured_snippet",
      rank_absolute: 1,
      domain: snippetOwner,
      title: `Featured snippet: ${keyword}`,
      description: "Direct answer extracted from top result.",
    });
    position = 2;
  }

  const usedDomains = new Set();
  for (const { domain, rank } of rankedDomains) {
    if (usedDomains.has(domain)) continue;
    usedDomains.add(domain);
    items.push({
      type: "organic",
      rank_absolute: rank,
      domain,
      title: `${domain} — ${keyword}`,
      url: `https://${domain}/${keyword.replace(/\s+/g, "-")}`,
      description: `Organic result for ${keyword} from ${domain}.`,
    });
  }

  for (const filler of fillerDomains) {
    if (items.filter((i) => i.type === "organic").length >= 50) break;
    if (usedDomains.has(filler)) continue;
    items.push({
      type: "organic",
      rank_absolute: position,
      domain: filler,
      title: `${filler} — ${keyword}`,
      url: `https://${filler}/search?q=${encodeURIComponent(keyword)}`,
      description: `Generic organic filler for ${keyword}.`,
    });
    position += 1;
  }

  return items.sort((a, b) => (a.rank_absolute ?? 99) - (b.rank_absolute ?? 99));
}

export function buildMockApiResponse(keyword, trackedDomains) {
  const items = buildMockSerpItems(keyword, trackedDomains);
  return {
    tasks: [
      {
        id: `mock-${seededHash(keyword)}`,
        status_code: 20000,
        status_message: "Ok.",
        result: [
          {
            keyword,
            type: "organic",
            se_domain: "google.com",
            location_code: 2840,
            language_code: "en",
            check_url: `https://google.com/search?q=${encodeURIComponent(keyword)}`,
            datetime: new Date().toISOString(),
            items_count: items.length,
            items,
          },
        ],
      },
    ],
  };
}

export function buildMockSerpBatch(keywords, clientUrl, competitorUrls) {
  const trackedDomains = [
    normalizeDomain(clientUrl),
    ...competitorUrls.map(normalizeDomain).filter(Boolean),
  ].filter(Boolean);

  return keywords.map((keyword) => ({
    keyword,
    response: buildMockApiResponse(keyword, trackedDomains),
    items: buildMockSerpItems(keyword, trackedDomains),
  }));
}

export function buildMockSearchVolumeMap(keywords) {
  const volumeMap = {};

  for (const keyword of keywords) {
    const key = keyword.toLowerCase().trim();
    const hash = seededHash(key + ":volume");
    const baseVolume = [320, 880, 1400, 2400, 3600, 5400, 8100, 12000, 22000, 48000][
      hash % 10
    ];
    const competitionLevels = ["LOW", "MEDIUM", "HIGH"];
    const competition = competitionLevels[hash % 3];
    const competitionIndex = 20 + (hash % 70);

    const monthlySearches = [];
    const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const variance = 0.75 + (seededHash(`${key}:${i}`) % 50) / 100;
      monthlySearches.push({
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        search_volume: Math.round(baseVolume * variance),
      });
    }

    volumeMap[key] = {
      searchVolume: baseVolume,
      competition,
      competitionIndex,
      cpc: Math.round((0.5 + (hash % 120) / 10) * 100) / 100,
      monthlySearches,
    };
  }

  return volumeMap;
}
