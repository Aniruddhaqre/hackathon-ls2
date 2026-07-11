import { BUCKET_LABELS, BUCKET_KEYS, formatSearchVolume } from "./constants";

const BRAND = {
  primary: [79, 70, 229],
  dark: [30, 27, 75],
  muted: [100, 116, 139],
  accent: [34, 211, 238],
  success: [52, 211, 153],
};

function rankLabel(rank) {
  if (rank === null || rank === undefined || rank > 50) return "51+";
  return `#${rank}`;
}

function addPageFooter(doc, pageNum) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  doc.setTextColor(...BRAND.muted);
  doc.text("SERP_Intel — Confidential Competitive Intelligence", 14, pageHeight - 8);
  doc.text(`Page ${pageNum}`, pageWidth - 14, pageHeight - 8, { align: "right" });
}

function drawSectionHeader(doc, title, y) {
  doc.setFillColor(...BRAND.primary);
  doc.rect(14, y, 4, 8, "F");
  doc.setFontSize(13);
  doc.setFont(undefined, "bold");
  doc.setTextColor(...BRAND.dark);
  doc.text(title, 20, y + 6);
  return y + 14;
}

function ensureSpace(doc, y, needed, pageNum) {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + needed > pageHeight - 20) {
    addPageFooter(doc, pageNum.current);
    doc.addPage();
    pageNum.current += 1;
    return 20;
  }
  return y;
}

function kpiRow(doc, startY, kpis) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const colWidth = (pageWidth - 28) / kpis.length;

  kpis.forEach((kpi, i) => {
    const x = 14 + i * colWidth;
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(x, startY, colWidth - 4, 22, 2, 2, "F");
    doc.setFontSize(7);
    doc.setFont(undefined, "bold");
    doc.setTextColor(...BRAND.muted);
    doc.text(kpi.label.toUpperCase(), x + 4, startY + 6);
    doc.setFontSize(11);
    doc.setTextColor(...BRAND.dark);
    doc.text(String(kpi.value), x + 4, startY + 13);
    doc.setFontSize(7);
    doc.setFont(undefined, "normal");
    doc.setTextColor(...BRAND.muted);
    doc.text(kpi.sub || "", x + 4, startY + 18);
  });

  return startY + 28;
}

export async function generatePdfReport(results) {
  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageNum = { current: 1 };
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFillColor(...BRAND.primary);
  doc.rect(0, 0, pageWidth, 42, "F");
  doc.setFontSize(22);
  doc.setFont(undefined, "bold");
  doc.setTextColor(255, 255, 255);
  doc.text("SERP_Intel", 14, 18);
  doc.setFontSize(11);
  doc.setFont(undefined, "normal");
  doc.text("Competitive Intelligence Report", 14, 26);
  doc.setFontSize(9);
  doc.text(
    `Generated ${new Date(results.meta.analyzedAt).toLocaleString()}`,
    pageWidth - 14,
    18,
    { align: "right" }
  );
  if (results.mockMode) {
    doc.setFillColor(251, 191, 36);
    doc.roundedRect(pageWidth - 52, 22, 38, 8, 2, 2, "F");
    doc.setFontSize(7);
    doc.setTextColor(30, 27, 75);
    doc.text("MOCK DATA", pageWidth - 33, 27.5, { align: "center" });
  }

  let y = 52;

  doc.setFontSize(9);
  doc.setTextColor(...BRAND.muted);
  [
    `Client: ${results.meta.clientDomain}`,
    `Competitors: ${results.meta.competitorDomains.join(", ") || "None"}`,
    `Market: ${results.meta.locationLabel} (code ${results.meta.locationCode})`,
    `Keywords Analyzed: ${results.meta.keywordCount}`,
  ].forEach((line) => {
    doc.text(line, 14, y);
    y += 5;
  });
  y += 4;

  y = drawSectionHeader(doc, "Executive Summary", y);
  const { metrics } = results;
  const vol = metrics.volume || {};

  y = kpiRow(doc, y, [
    {
      label: "Top 1 Leader",
      value: metrics.top1Leader
        ? `${metrics.top1Leader.label} (${metrics.top1Leader.count})`
        : "—",
      sub: `${Math.round(((metrics.top1Leader?.count || 0) / results.meta.keywordCount) * 100)}% of keywords`,
    },
    {
      label: "Total Monthly Volume",
      value: formatSearchVolume(vol.totalMonthlyVolume ?? 0),
      sub: `Avg ${formatSearchVolume(vol.averageMonthlyVolume ?? 0)} / kw`,
    },
    {
      label: "AI Overviews",
      value: metrics.totalAiOverviews,
      sub: `${Math.round((metrics.totalAiOverviews / results.meta.keywordCount) * 100)}% of set`,
    },
    {
      label: "Snippet Leader",
      value: metrics.snippetLeaderboard?.[0]?.label || "None",
      sub: `${metrics.snippetLeaderboard?.[0]?.wins || 0} wins`,
    },
  ]);

  y = ensureSpace(doc, y, 40, pageNum);
  y = drawSectionHeader(doc, "Visibility Bucket Summary", y);

  autoTable(doc, {
    startY: y,
    head: [["Domain", ...BUCKET_LABELS, "Top 1 %"]],
    body: results.competitors.map((c) => [
      `${c.label}\n${c.domain}`,
      ...BUCKET_KEYS.map((k) => c.buckets[k]),
      `${c.top1Share}%`,
    ]),
    theme: "grid",
    headStyles: {
      fillColor: BRAND.primary,
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8,
    },
    bodyStyles: { fontSize: 8, textColor: BRAND.dark },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: { 0: { cellWidth: 42, fontStyle: "bold" } },
    margin: { left: 14, right: 14 },
  });
  y = doc.lastAutoTable.finalY + 10;

  y = ensureSpace(doc, y, 40, pageNum);
  y = drawSectionHeader(doc, "Visibility Distribution (%)", y);

  autoTable(doc, {
    startY: y,
    head: [["Domain", ...BUCKET_LABELS]],
    body: results.chartData.map((row) => [
      row.name,
      ...BUCKET_LABELS.map((label) => `${row[label] ?? 0}%`),
    ]),
    theme: "striped",
    headStyles: {
      fillColor: BRAND.dark,
      textColor: [255, 255, 255],
      fontSize: 8,
    },
    bodyStyles: { fontSize: 8 },
    margin: { left: 14, right: 14 },
  });
  y = doc.lastAutoTable.finalY + 10;

  y = ensureSpace(doc, y, 30, pageNum);
  y = drawSectionHeader(doc, "Keyword Performance Matrix", y);

  const competitorLabels = results.competitors.map((c) => c.label);
  const sortedKeywords = [...results.keywordRows].sort(
    (a, b) => (b.searchVolume || 0) - (a.searchVolume || 0)
  );

  autoTable(doc, {
    startY: y,
    head: [
      [
        "Keyword",
        "Monthly Vol.",
        "Competition",
        "CPC",
        ...competitorLabels,
        "AI Ovw.",
        "Snippet",
      ],
    ],
    body: sortedKeywords.map((row) => [
      row.keyword,
      formatSearchVolume(row.searchVolume),
      row.competition || "—",
      row.cpc != null ? `$${row.cpc.toFixed(2)}` : "—",
      ...results.competitors.map((c) => rankLabel(row.ranks[c.domain])),
      row.hasAiOverview ? "Yes" : "—",
      row.featuredSnippetOwner || "—",
    ]),
    theme: "grid",
    headStyles: {
      fillColor: BRAND.primary,
      textColor: [255, 255, 255],
      fontSize: 7,
      fontStyle: "bold",
    },
    bodyStyles: { fontSize: 7, textColor: BRAND.dark },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 48 },
      1: { cellWidth: 22, fontStyle: "bold", textColor: [109, 40, 217] },
    },
    margin: { left: 14, right: 14 },
    didDrawPage: () => addPageFooter(doc, pageNum.current),
  });
  y = doc.lastAutoTable.finalY + 10;
  pageNum.current = doc.getNumberOfPages();

  y = ensureSpace(doc, y, 50, pageNum);
  y = drawSectionHeader(doc, "AI-Grounded Strategic Insights", y);

  const insightSections = [
    { title: "Competitive Gap Analysis", key: "competitiveGap", color: [244, 63, 94] },
    { title: "SERP Real Estate Snapshot", key: "serpRealEstate", color: BRAND.accent },
    { title: "Strategic Recommendation", key: "recommendation", color: BRAND.success },
  ];

  for (const section of insightSections) {
    y = ensureSpace(doc, y, 30, pageNum);
    doc.setFillColor(...section.color);
    doc.rect(14, y, pageWidth - 28, 7, "F");
    doc.setFontSize(9);
    doc.setFont(undefined, "bold");
    doc.setTextColor(255, 255, 255);
    doc.text(section.title, 18, y + 5);
    y += 10;
    doc.setFontSize(9);
    doc.setFont(undefined, "normal");
    doc.setTextColor(...BRAND.dark);
    const text = results.insights?.[section.key] || "";
    const lines = doc.splitTextToSize(text, pageWidth - 32);
    doc.text(lines, 16, y);
    y += lines.length * 4.5 + 8;
  }

  addPageFooter(doc, pageNum.current);
  doc.save(`serp-intel-report-${results.meta.clientDomain}-${Date.now()}.pdf`);
}
