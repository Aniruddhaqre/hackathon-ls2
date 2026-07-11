import { NextResponse } from "next/server";
import {
  fetchSerpData,
  extractSerpItems,
  fetchSearchVolume,
  enrichKeywordRowsWithVolume,
  computeVolumeMetrics,
} from "@/lib/dataforseo-client";
import { buildMockSerpItems, buildMockSearchVolumeMap } from "@/lib/mock-data";
import { generateInsights } from "@/lib/llm-insights";
import {
  normalizeDomain,
  parseKeywords,
  BUCKET_LABELS,
  BUCKET_KEYS,
  getLocationLabel,
} from "@/lib/constants";
import {
  processKeywordResult,
  aggregateResults,
  buildPercentageChartData,
} from "@/lib/serp-processor";
import { createClient } from "@/lib/supabase/server";
import { saveAnalysisRun } from "@/lib/save-analysis-run";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      clientUrl,
      competitors = [],
      locationCode = 2840,
      keywords: keywordsRaw,
      mockMode = false,
    } = body;

    if (!clientUrl?.trim()) {
      return NextResponse.json(
        { error: "Client URL is required." },
        { status: 400 }
      );
    }

    const keywords = parseKeywords(keywordsRaw);
    if (keywords.length === 0) {
      return NextResponse.json(
        { error: "At least one keyword is required." },
        { status: 400 }
      );
    }

    const clientDomain = normalizeDomain(clientUrl);
    const competitorDomains = competitors
      .map(normalizeDomain)
      .filter(Boolean)
      .slice(0, 4);

    const trackedDomains = [clientDomain, ...competitorDomains];
    const domainLabels = [
      "Client",
      ...competitorDomains.map((d, i) => `Competitor ${i + 1}`),
    ];

    const keywordRows = [];

    for (const keyword of keywords) {
      let items;

      if (mockMode) {
        items = buildMockSerpItems(keyword, trackedDomains);
      } else {
        try {
          const apiResponse = await fetchSerpData(keyword, locationCode);
          items = extractSerpItems(apiResponse);
        } catch (fetchError) {
          return NextResponse.json(
            {
              error: fetchError.message || "DataForSEO fetch failed.",
              hint: "Enable Mock Mode for presentations without API credentials.",
            },
            { status: 502 }
          );
        }
      }

      keywordRows.push(
        processKeywordResult(keyword, items, trackedDomains)
      );
    }

    let volumeMap;
    if (mockMode) {
      volumeMap = buildMockSearchVolumeMap(keywords);
    } else {
      try {
        volumeMap = await fetchSearchVolume(keywords, locationCode);
      } catch (volumeError) {
        return NextResponse.json(
          {
            error: volumeError.message || "Search volume fetch failed.",
            hint: "Enable Mock Mode or verify DataForSEO credentials.",
          },
          { status: 502 }
        );
      }
    }

    const enrichedKeywordRows = enrichKeywordRowsWithVolume(
      keywordRows,
      volumeMap
    );

    const aggregated = aggregateResults(
      enrichedKeywordRows,
      trackedDomains,
      domainLabels
    );

    const chartData = buildPercentageChartData(
      aggregated.competitors,
      aggregated.totalKeywords
    );

    const volumeMetrics = computeVolumeMetrics(enrichedKeywordRows);

    const insights = await generateInsights(
      { ...aggregated, volumeMetrics },
      clientDomain
    );

    const responseData = {
      success: true,
      mockMode,
      meta: {
        clientDomain,
        competitorDomains,
        locationCode,
        locationLabel: getLocationLabel(locationCode),
        keywordCount: keywords.length,
        analyzedAt: new Date().toISOString(),
      },
      metrics: {
        top1Leader: findLeader(aggregated.competitors, "top1"),
        totalAiOverviews: aggregated.totalAiOverviews,
        snippetLeaderboard: aggregated.snippetLeaderboard,
        volume: volumeMetrics,
      },
      competitors: aggregated.competitors,
      keywordRows: aggregated.keywordRows,
      chartData,
      bucketLabels: BUCKET_LABELS,
      bucketKeys: BUCKET_KEYS,
      insights,
    };

    let historyId = null;
    try {
      const supabase = await createClient();
      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const saved = await saveAnalysisRun(supabase, user.id, {
            keywordsRaw,
            mockMode,
            responseData,
          });
          historyId = saved.id;
        }
      }
    } catch (saveError) {
      console.error("[analyze] history save failed:", saveError);
    }

    return NextResponse.json({
      ...responseData,
      historyId,
      savedToHistory: Boolean(historyId),
    });
  } catch (error) {
    console.error("[analyze] error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error." },
      { status: 500 }
    );
  }
}

function findLeader(competitors, bucketKey) {
  if (!competitors.length) return null;
  const sorted = [...competitors].sort(
    (a, b) => b.buckets[bucketKey] - a.buckets[bucketKey]
  );
  return {
    label: sorted[0].label,
    domain: sorted[0].domain,
    count: sorted[0].buckets[bucketKey],
  };
}
