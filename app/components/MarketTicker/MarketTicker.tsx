import { tickerItems } from "../../mocks/data";

export function MarketTicker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <div className="market-ticker">
      <div className="market-ticker__track">
        {items.map((item, i) => (
          <div className="market-ticker__item" key={`${item.symbol}-${i}`}>
            <span className="market-ticker__symbol">{item.symbol}</span>
            <span className="market-ticker__value">{item.value}</span>
            <span
              className={`market-ticker__change ${item.up ? "is-up" : "is-down"}`}
            >
              {item.up ? "▲" : "▼"} {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
