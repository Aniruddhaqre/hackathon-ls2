import {
  createDomainState,
  normalizeDomain,
  rankToBucket,
} from "./constants";

export function extractOrganicRanks(items, trackedDomains) {
  const ranks = {};
  for (const domain of trackedDomains) {
    ranks[domain] = null;
  }

  const organicItems = (items || []).filter((item) => item.type === "organic");

  for (const item of organicItems) {
    const itemDomain = normalizeDomain(item.domain || "");
    if (!trackedDomains.includes(itemDomain)) continue;

    const rank = item.rank_absolute ?? item.absolute_rank ?? item.rank_group;
    if (rank == null) continue;

    if (ranks[itemDomain] === null || rank < ranks[itemDomain]) {
      ranks[itemDomain] = rank;
    }
  }

  return ranks;
}

export function extractFeatureFlags(items, trackedDomains) {
  let hasAiOverview = false;
  let featuredSnippetOwner = null;

  for (const item of items || []) {
    if (item.type === "ai_overview") {
      hasAiOverview = true;
    }
    if (item.type === "featured_snippet" && !featuredSnippetOwner) {
      const owner = normalizeDomain(item.domain || "");
      if (trackedDomains.includes(owner)) {
        featuredSnippetOwner = owner;
      }
    }
  }

  return { hasAiOverview, featuredSnippetOwner };
}

export function processKeywordResult(keyword, items, trackedDomains) {
  const ranks = extractOrganicRanks(items, trackedDomains);
  const { hasAiOverview, featuredSnippetOwner } = extractFeatureFlags(
    items,
    trackedDomains
  );

  return {
    keyword,
    ranks,
    hasAiOverview,
    featuredSnippetOwner,
  };
}

export function aggregateResults(keywordRows, trackedDomains, domainLabels) {
  const domainState = createDomainState(trackedDomains);

  for (const row of keywordRows) {
    for (const domain of trackedDomains) {
      const rank = row.ranks[domain];
      const bucket = rankToBucket(rank);
      domainState[domain].buckets[bucket] += 1;

      if (row.featuredSnippetOwner === domain) {
        domainState[domain].featuredSnippetWins += 1;
      }
    }
  }

  const totalKeywords = keywordRows.length;

  const competitors = trackedDomains.map((domain, index) => ({
    domain,
    label: domainLabels[index] || domain,
    buckets: { ...domainState[domain].buckets },
    aiOverviewCount: domainState[domain].aiOverviewCount,
    featuredSnippetWins: domainState[domain].featuredSnippetWins,
    top1Share:
      totalKeywords > 0
        ? Math.round((domainState[domain].buckets.top1 / totalKeywords) * 100)
        : 0,
  }));

  const totalAiOverviews = keywordRows.filter((r) => r.hasAiOverview).length;

  const snippetLeaderboard = [...competitors]
    .sort((a, b) => b.featuredSnippetWins - a.featuredSnippetWins)
    .map((c) => ({
      domain: c.domain,
      label: c.label,
      wins: c.featuredSnippetWins,
    }));

  return {
    competitors,
    keywordRows,
    totalKeywords,
    totalAiOverviews,
    snippetLeaderboard,
  };
}

export function buildChartData(competitors) {
  const { BUCKET_LABELS, BUCKET_KEYS } = require("./constants");
  return competitors.map((c) => {
    const row = { name: c.label };
    BUCKET_KEYS.forEach((key, i) => {
      row[BUCKET_LABELS[i]] = c.buckets[key];
    });
    return row;
  });
}

export function buildPercentageChartData(competitors, totalKeywords) {
  const { BUCKET_LABELS, BUCKET_KEYS } = require("./constants");
  if (totalKeywords === 0) return [];

  return competitors.map((c) => {
    const row = { name: c.label };
    BUCKET_KEYS.forEach((key, i) => {
      row[BUCKET_LABELS[i]] = Math.round(
        (c.buckets[key] / totalKeywords) * 100
      );
    });
    return row;
  });
}
