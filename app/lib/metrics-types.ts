export interface Company {
  /** The company name as returned by the API — used as the lookup key everywhere. */
  key: string;
  name: string;
  initials: string;
  color: string;
}

export type MetricKey =
  | "revenue"
  | "netIncome"
  | "operatingIncome"
  | "cashFlow"
  | "totalAssets"
  | "totalLiabilities";

export interface MetricRow {
  key: MetricKey;
  label: string;
  sub: string;
  /** Company key -> value in $ millions, or null when the filing didn't report it. */
  values: Record<string, number | null>;
}

export interface QualitativeInsights {
  growth: string[];
  risk: string[];
}

export interface DashboardData {
  year: string;
  companies: Company[];
  metrics: MetricRow[];
  qualitative: Record<string, QualitativeInsights>;
}
