export type CompanyKey = "AAPL" | "MSFT" | "TSLA";

export interface Company {
  key: CompanyKey;
  name: string;
  color: string;
}

export const companies: Company[] = [
  { key: "AAPL", name: "Apple", color: "#3987e5" },
  { key: "MSFT", name: "Microsoft", color: "#199e70" },
  { key: "TSLA", name: "Tesla", color: "#d95926" },
];

export interface Metric {
  key: string;
  label: string;
  sub: string;
  values: Record<CompanyKey, number>;
}

/** FY2024 figures in $ millions, from each company's public 10-K. */
export const metrics: Metric[] = [
  {
    key: "revenue",
    label: "Revenue",
    sub: "Total company revenue",
    values: { AAPL: 391035, MSFT: 245122, TSLA: 97690 },
  },
  {
    key: "netIncome",
    label: "Net income",
    sub: "Profitability after expenses",
    values: { AAPL: 93736, MSFT: 88136, TSLA: 7091 },
  },
  {
    key: "opIncome",
    label: "Operating income",
    sub: "Earnings from operations",
    values: { AAPL: 123216, MSFT: 109433, TSLA: 7076 },
  },
  {
    key: "opCashFlow",
    label: "Operating cash flow",
    sub: "Cash generated from operations",
    values: { AAPL: 118254, MSFT: 118548, TSLA: 14923 },
  },
  {
    key: "totalAssets",
    label: "Total assets",
    sub: "Total economic resources",
    values: { AAPL: 364980, MSFT: 512163, TSLA: 122070 },
  },
  {
    key: "totalLiabilities",
    label: "Total liabilities",
    sub: "Total outstanding obligations",
    values: { AAPL: 308030, MSFT: 243686, TSLA: 48390 },
  },
];

export interface QualitativeInsights {
  growth: string[];
  risk: string[];
}

export const qualitative: Record<CompanyKey, QualitativeInsights> = {
  AAPL: {
    growth: [
      "Higher net sales of Services, including advertising, App Store, and cloud",
      "Increased Mac sales driven by higher laptop volumes",
      "Continued growth in the installed base across all geographic segments",
    ],
    risk: [
      "Macroeconomic conditions including inflation, interest rates, and currency",
      "Concentration of manufacturing with a limited number of suppliers",
      "Intensifying competition and pricing pressure in core product categories",
    ],
  },
  MSFT: {
    growth: [
      "Microsoft Cloud revenue growth, led by Azure and other cloud services",
      "Continued adoption of AI-powered Copilot across the commercial product suite",
      "Growth in Windows OEM and Devices tied to commercial PC refresh cycles",
    ],
    risk: [
      "Intense competition across cloud, AI, and productivity software markets",
      "Cybersecurity incidents and data-protection regulatory exposure",
      "Capital-intensive AI infrastructure buildout pressuring near-term margins",
    ],
  },
  TSLA: {
    growth: [
      "Expansion of energy generation and storage deployments",
      "Lower cost of goods sold per vehicle from manufacturing efficiencies",
      "Growth in regulatory credit sales and software/services revenue",
    ],
    risk: [
      "Pricing pressure and reduced average selling prices across the vehicle lineup",
      "Execution risk in scaling Cybertruck and new-model production",
      "Declining regulatory-credit revenue as competitors close the EV gap",
    ],
  },
};

export interface TickerItem {
  symbol: string;
  value: string;
  change: string;
  up: boolean;
}

export const tickerItems: TickerItem[] = [
  { symbol: "S&P 500", value: "5,932.18", change: "+0.42%", up: true },
  { symbol: "NASDAQ", value: "19,204.55", change: "+0.71%", up: true },
  { symbol: "DOW", value: "42,118.30", change: "+0.18%", up: true },
  { symbol: "10Y", value: "4.28%", change: "-0.03", up: false },
  { symbol: "AAPL", value: "241.05", change: "-0.38%", up: false },
  { symbol: "MSFT", value: "512.10", change: "+0.62%", up: true },
  { symbol: "TSLA", value: "268.33", change: "-3.05%", up: false },
];

export interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

export const chatThread: ChatMessage[] = [
  {
    role: "assistant",
    text: "Hello! I'm your AI Financial Analyst. Ask me anything about the ingested company reports — revenue trends, risk analysis, growth drivers, and more.",
  },
  { role: "user", text: "How does Apple's operating margin compare to Microsoft's?" },
  {
    role: "assistant",
    text: "Apple's FY2024 operating margin is ~31.5% ($123.2B on $391.0B revenue). Microsoft's is ~44.6% ($109.4B on $245.1B revenue) — its software-heavy mix carries structurally higher margins even though Apple's absolute revenue is larger.",
  },
  { role: "user", text: "What's driving Tesla's net income drop?" },
  {
    role: "assistant",
    text: "Tesla's FY2024 net income fell to $7.09B from $14.99B in FY2023 (−52.7%). The filing cites vehicle pricing pressure, higher costs during the Cybertruck ramp, and lower regulatory-credit revenue as the main drivers.",
  },
];
