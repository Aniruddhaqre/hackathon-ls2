export async function saveAnalysisRun(supabase, userId, { keywordsRaw, mockMode, responseData }) {
  const { meta } = responseData;

  const { data, error } = await supabase
    .from("analysis_runs")
    .insert({
      user_id: userId,
      client_domain: meta.clientDomain,
      competitor_domains: meta.competitorDomains ?? [],
      location_code: meta.locationCode,
      location_label: meta.locationLabel,
      keyword_count: meta.keywordCount,
      keywords_raw: keywordsRaw ?? null,
      mock_mode: Boolean(mockMode),
      results: responseData,
    })
    .select("id")
    .single();

  if (error) {
    console.error("[saveAnalysisRun] error:", error);
    return { id: null, error };
  }

  return { id: data.id, error: null };
}
