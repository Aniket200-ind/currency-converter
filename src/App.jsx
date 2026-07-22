//! src/App.jsx

import { useEffect } from "react";
import Header from "./components/Header";
import Ticker from "./components/Ticker";
import { useCurrencyStore } from "./store/useCurrencyStore";
import { Converter } from "./components/Converter";

function App() {
  const { fetchCurrencies, fetchTickerData, convertCurrency } =
    useCurrencyStore();

  useEffect(() => {
    fetchCurrencies();
    fetchTickerData();
    convertCurrency();
  }, []);

  return (
    <main className="bg-neutral-900 min-h-screen">
      <Header />
      <Ticker />
      <div className="max-w-5xl mx-auto px-4 sm:px-14 py-8 space-y-8">
        <Converter />
      </div>
    </main>
  );
}

export default App;
