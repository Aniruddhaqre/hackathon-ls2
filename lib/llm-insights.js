import { BUCKET_LABELS, BUCKET_KEYS } from "./constants";

export async function generateInsights(aggregated, clientDomain) {
  const apiKey = process.env.GEMINI_API_KEY;
  const prompt = buildPrompt(aggregated, clientDomain);

  if (apiKey && apiKey !== "your_gemini_key") {
    try {
      const llmResult = await callGemini(prompt, apiKey);
      if (llmResult) return llmResult;
    } catch {
      // Fall through to template generator
    }
  }

  return generateTemplateInsights(aggregated, clientDomain);
}

function buildPrompt(aggregated, clientDomain) {
  const {
    competitors,
    totalKeywords,
    totalAiOverviews,
    snippetLeaderboard,
    volumeMetrics,
  } = aggregated;

  const matrixText = competitors
    .map((c) => {
      const bucketStr = BUCKET_KEYS.map(
        (k, i) => `${BUCKET_LABELS[i]}: ${c.buckets[k]}`
      ).join(", ");
      return `${c.label} (${c.domain}): ${bucketStr} | Top1 Share: ${c.top1Share}% | Snippets: ${c.featuredSnippetWins}`;
    })
    .join("\n");

  const volumeText = volumeMetrics
    ? `TOTAL MONTHLY SEARCH VOLUME: ${volumeMetrics.totalMonthlyVolume?.toLocaleString() || 0}
AVERAGE MONTHLY VOLUME PER KEYWORD: ${volumeMetrics.averageMonthlyVolume?.toLocaleString() || 0}
HIGHEST VOLUME KEYWORD: ${volumeMetrics.topKeywordByVolume?.keyword || "N/A"} (${volumeMetrics.topKeywordByVolume?.searchVolume?.toLocaleString() || 0}/mo)`
    : "";

  return `You are a senior SEO strategist analyzing SERP competitive intelligence.

CLIENT DOMAIN: ${clientDomain}
TOTAL KEYWORDS ANALYZED: ${totalKeywords}
TOTAL KEYWORDS WITH AI OVERVIEW: ${totalAiOverviews}
FEATURED SNIPPET LEADER: ${snippetLeaderboard[0]?.label || "None"} (${snippetLeaderboard[0]?.wins || 0} wins)
${volumeText}

RANKING DISTRIBUTION MATRIX:
${matrixText}

Return exactly three sections as JSON:
{
  "competitiveGap": "2-3 sentences on structural weaknesses where competitors dominate",
  "serpRealEstate": "2-3 sentences on AI Overview threats and Featured Snippet dominance",
  "recommendation": "2-3 sentences of actionable strategic recommendation"
}`;
}

async function callGemini(prompt, apiKey) {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [
          {
            text: "You are an SEO competitive intelligence analyst. Respond only with valid JSON.",
          },
        ],
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) return null;

  const data = await response.json();
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) return null;

  const parsed = JSON.parse(content);
  return {
    competitiveGap: parsed.competitiveGap || "",
    serpRealEstate: parsed.serpRealEstate || "",
    recommendation: parsed.recommendation || "",
  };
}

function generateTemplateInsights(aggregated, clientDomain) {
  const client = aggregated.competitors.find((c) => c.domain === clientDomain);
  const rivals = aggregated.competitors.filter(
    (c) => c.domain !== clientDomain
  );

  if (!client) {
    return {
      competitiveGap: "Insufficient data to perform competitive gap analysis.",
      serpRealEstate: "No SERP feature data available.",
      recommendation: "Run analysis with valid domain inputs.",
    };
  }

  const topRival = [...rivals].sort(
    (a, b) =>
      b.buckets.top1 +
      b.buckets.rank2to5 -
      (a.buckets.top1 + a.buckets.rank2to5)
  )[0];

  const clientTopVisibility =
    client.buckets.top1 + client.buckets.rank2to5 + client.buckets.rank6to10;
  const rivalTopVisibility = topRival
    ? topRival.buckets.top1 +
      topRival.buckets.rank2to5 +
      topRival.buckets.rank6to10
    : 0;

  const gapPct = aggregated.totalKeywords
    ? Math.round(
        ((rivalTopVisibility - clientTopVisibility) /
          aggregated.totalKeywords) *
          100
      )
    : 0;

  const snippetLeader = aggregated.snippetLeaderboard[0];

  const competitiveGap =
    topRival && gapPct > 0
      ? `${topRival.label} leads in top-10 visibility with ${rivalTopVisibility} of ${aggregated.totalKeywords} keywords versus your ${clientTopVisibility} — a ${Math.abs(gapPct)}% structural gap in high-intent SERP real estate. Your ${client.buckets.rank51plus} unranked keywords represent the largest recovery opportunity.`
      : `You hold competitive parity or leadership in top-10 visibility (${clientTopVisibility}/${aggregated.totalKeywords} keywords). Focus on defending ${client.buckets.top1} #1 positions while expanding mid-funnel coverage in ranks 11-30 (${client.buckets.rank11to30} keywords).`;

  const serpRealEstate =
    aggregated.totalAiOverviews > 0
      ? `AI Overviews appear on ${aggregated.totalAiOverviews} of ${aggregated.totalKeywords} keywords (${Math.round((aggregated.totalAiOverviews / aggregated.totalKeywords) * 100)}%), compressing organic CTR. ${snippetLeader?.label || "No domain"} dominates featured snippets with ${snippetLeader?.wins || 0} wins — a critical zero-click capture vector.`
      : `No AI Overview presence detected across the keyword set. Featured snippet ownership is led by ${snippetLeader?.label || "no tracked domain"} with ${snippetLeader?.wins || 0} wins.`;

  const recommendation =
    client.buckets.rank51plus > client.buckets.top1
      ? `Prioritize content gap remediation for ${client.buckets.rank51plus} unranked keywords via topical cluster expansion. Target featured snippet optimization on high-volume terms where ${snippetLeader?.label || "competitors"} currently hold answer boxes.`
      : `Double down on ${client.buckets.top1} #1 positions with SERP feature enrichment (FAQ schema, snippet formatting). Displace ${topRival?.label || "competitors"} in the rank 2-5 bucket (${client.buckets.rank2to5} vs ${topRival?.buckets?.rank2to5 || 0}) through on-page authority signals and internal linking.`;

  return { competitiveGap, serpRealEstate, recommendation };
}
