import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase is not configured." },
        { status: 503 }
      );
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const { data: runs, error } = await supabase
      .from("analysis_runs")
      .select(
        "id, client_domain, competitor_domains, location_label, keyword_count, mock_mode, created_at, results->metrics"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const summaries = (runs ?? []).map((run) => ({
      id: run.id,
      clientDomain: run.client_domain,
      competitorDomains: run.competitor_domains,
      locationLabel: run.location_label,
      keywordCount: run.keyword_count,
      mockMode: run.mock_mode,
      createdAt: run.created_at,
      totalMonthlyVolume:
        run.metrics?.volume?.totalMonthlyVolume ?? null,
      top1Leader: run.metrics?.top1Leader?.label ?? null,
    }));

    return NextResponse.json({ runs: summaries });
  } catch (error) {
    console.error("[history GET] error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error." },
      { status: 500 }
    );
  }
}
