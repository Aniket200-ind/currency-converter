//! src/App.jsx

import { useEffect } from "react";
import Header from "./components/Header";
import Ticker from "./components/Ticker";
import { useCurrencyStore } from "./store/useCurrencyStore";



function App() {
  const { fetchCurrencies, fetchTickerData } = useCurrencyStore();

  useEffect(() => {
    fetchCurrencies();
    fetchTickerData();
  }, []);


  return (
    <main className="bg-neutral-900 h-screen">
      <Header />
      <Ticker />
    </main>
  );
}

export default App;
