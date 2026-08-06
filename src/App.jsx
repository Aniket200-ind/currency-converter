//! src/App.jsx

import { useEffect } from "react";
import Header from "./components/Header";
import Ticker from "./components/Ticker";
import { useCurrencyStore } from "./store/useCurrencyStore";
import { Converter } from "./components/Converter";
import { Toaster } from "react-hot-toast";
import { TabView } from "./components/TabView";

function App() {
  const { fetchCurrencies, fetchTickerData, convertCurrency, fetchFavoriteRates } =
    useCurrencyStore();

  useEffect(() => {
    fetchCurrencies();
    fetchTickerData();
    convertCurrency();
    fetchFavoriteRates();
  }, []);

  return (
    <main className="bg-neutral-900 min-h-screen">
      <Header />
      <Ticker />
      <div className="max-w-5xl mx-auto px-4 sm:px-14 py-6">
        <Converter />
        <TabView />
      </div>
      <Toaster
      position="bottom-right"
      toastOptions={{
          style: {
            background: "#333",
            color: "#fff",
          },
        }}
      />
    </main>
  );
}

export default App;
