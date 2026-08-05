import type {
  Company,
  DashboardData,
  MetricKey,
  MetricRow,
  QualitativeInsights,
} from "./metrics-types";

const API_URL = process.env.API_URL || "";

interface RawMetric {
  company: string;
  year: string;
  revenue: string | null;
  net_income: string | null;
  operating_income: string | null;
  cash_flow: string | null;
  total_assets: string | null;
  total_liabilities: string | null;
  risk_factors: string | null;
  growth_drivers: string | null;
  source_file: string;
  created_at: string;
}

// Assigned by ingestion order — the server doesn't provide a brand color.
const PALETTE = [
  "#3987e5",
  "#199e70",
  "#d95926",
  "#a15fe0",
  "#d9367a",
  "#3ba3c9",
  "#c98f1f",
];

const METRIC_DEFS: Array<{
  key: MetricKey;
  label: string;
  sub: string;
  field: keyof RawMetric;
}> = [
  {
    key: "revenue",
    label: "Revenue",
    sub: "Total company revenue",
    field: "revenue",
  },
  {
    key: "netIncome",
    label: "Net income",
    sub: "Profitability after expenses",
    field: "net_income",
  },
  {
    key: "operatingIncome",
    label: "Operating income",
    sub: "Earnings from operations",
    field: "operating_income",
  },
  {
    key: "cashFlow",
    label: "Operating cash flow",
    sub: "Cash generated from operations",
    field: "cash_flow",
  },
  {
    key: "totalAssets",
    label: "Total assets",
    sub: "Total economic resources",
    field: "total_assets",
  },
  {
    key: "totalLiabilities",
    label: "Total liabilities",
    sub: "Total outstanding obligations",
    field: "total_liabilities",
  },
];

/** Filing values arrive as formatted strings ("$716,924", sometimes with a stray unit suffix like "M"). */
function parseMoney(value: string | null): number | null {
  if (!value) return null;
  const cleaned = value.replace(/[^0-9.-]/g, "");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Qualitative fields arrive as a single "- bullet\n- bullet" markdown-ish string. */
function splitBullets(text: string | null): string[] {
  if (!text) return [];
  return text
    .split("\n")
    .map((line) => line.replace(/^[-•]\s*/, "").trim())
    .filter(Boolean);
}

export async function fetchDashboardData(): Promise<DashboardData> {
  const res = await fetch(`${API_URL}/api/metrics`);
  if (!res.ok) {
    throw new Error(
      `Failed to fetch ${API_URL}/api/metrics: ${res.status} ${res.statusText}`,
    );
  }
  const body = (await res.json()) as { metrics: RawMetric[] };
  const rows = body.metrics ?? [];

  const companies: Company[] = rows.map((row, i) => ({
    key: row.company,
    name: row.company,
    initials: row.company.slice(0, 2).toUpperCase(),
    color: PALETTE[i % PALETTE.length],
  }));

  const metrics: MetricRow[] = METRIC_DEFS.map((def) => ({
    key: def.key,
    label: def.label,
    sub: def.sub,
    values: Object.fromEntries(
      rows.map((row) => [
        row.company,
        parseMoney(row[def.field] as string | null),
      ]),
    ),
  }));

  const qualitative: Record<string, QualitativeInsights> = Object.fromEntries(
    rows.map((row) => [
      row.company,
      {
        growth: splitBullets(row.growth_drivers),
        risk: splitBullets(row.risk_factors),
      },
    ]),
  );

  return { year: rows[0]?.year ?? "", companies, metrics, qualitative };
}
