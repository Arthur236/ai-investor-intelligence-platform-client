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
];
