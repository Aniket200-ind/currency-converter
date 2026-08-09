//! src/components/Ticker.jsx

import { useCurrencyStore } from "../store/useCurrencyStore";

function Ticker() {
  const tickerData = useCurrencyStore((state) => state.tickerData);
  const isTickerLoading = useCurrencyStore((state) => state.isTickerLoading);
  const tickerError = useCurrencyStore((state) => state.tickerError);

  return (
    <aside aria-label="Live currency rates ticker" className="flex">
      {isTickerLoading && <p>Loading...</p>}
      {tickerError && <p>{tickerError}</p>}
      <p className="uppercase bg-accent-500 text-[10px] px-4 py-2 font-bold flex items-center whitespace-nowrap letters tracking-widest">
        <span className="live-dot"></span>
        Live Markets
      </p>
      <div className="ticker-container w-full overflow-hidden border border-neutral-700">
        <div className="ticker-content">
          <ul
            className="text-neutral-500 bg-neutral-800 flex items-center py-2"
            role="list"
          >
            {tickerData.map((item) => (
              <li
                key={item.code}
                className="text-[12px] space-x-3 px-5 border-r border-neutral-500 last:border-r-0"
              >
                <span> INR/{item.code}</span>
                <span className="text-neutral-50">{item.rate}</span>
                <span
                  className={
                    item.change > 0 ? "text-green-500" : "text-red-500"
                  }
                >
                  {item.change > 0 ? "▲" : "▼"}
                  {item.change}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

export default Ticker;
