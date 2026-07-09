//! src/components/Ticker.jsx

import { useCurrencyStore } from '../store/useCurrencyStore';

function Ticker() {
  const { tickerData, isTickerLoading, tickerError } = useCurrencyStore();
  
  return (
    <aside aria-label="Live currency rates ticker" className='flex'>
      {isTickerLoading && <p>Loading...</p>}
      {tickerError && <p>{tickerError}</p>}
      <p className='uppercase bg-accent-500 text-[10px] sm:text-sm '>
        <span>.</span>
        Live Markets
      </p>
      <ul className='text-neutral-500 bg-neutral-800 flex w-full items-center ticker-container' role='marquee'>
        <div className='ticker-content space-x-5'>
        {tickerData.map(item => (
          <li key={item.code} className='text-sm space-x-3'>
            <span> INR/{item.code}</span>
            <span>{item.rate}</span>
            <span className={item.change > 0 ? 'text-green-500' : 'text-red-500'}>{item.change > 0 ? "▲" : "▼"}{item.change}%</span>
          </li>
        ))}
      </div>
      </ul>
    </aside>
  )
}

export default Ticker;
