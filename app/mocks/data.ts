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
