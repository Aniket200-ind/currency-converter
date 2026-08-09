//! src/store/slices/convertCurrencySlice.js

import { parseAmount } from "@/lib/format";

export const createConvertCurrencySlice = (set, get) => ({
  rate: 0,
  amount: "1000",
  fromCurrency: "INR",
  toCurrency: "USD",
  receiveAmount: 0,
  isConverting: false,
  conversionError: null,

  setAmount(value) {
    const parsed = parseAmount(value);
    const receiveAmount = Number.isFinite(parsed) ? parsed * get().rate : 0;
    set({ amount: value, receiveAmount });
  },

  swapCurrency() {
    const newFrom = get().toCurrency;
    const newTo = get().fromCurrency;
    set({ fromCurrency: newFrom, toCurrency: newTo });
    get().convertCurrency(newFrom, newTo);
  },

  setFromCurrency(code) {
    set({ fromCurrency: code });
    get().convertCurrency(code, get().toCurrency);
  },

  setToCurrency(code) {
    set({ toCurrency: code });
    get().convertCurrency(get().fromCurrency, code);
  },

  async convertCurrency(fromCurrency, toCurrency) {
    const from = fromCurrency || get().fromCurrency;
    const to = toCurrency || get().toCurrency;

    set({ isConverting: true, conversionError: null });
    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v2/rate/${from}/${to}`,
      );
      if (!response.ok) {
        set({
          isConverting: false,
          conversionError: "Network response was not ok",
        });
        return;
      }
      const data = await response.json();
      const rate = data.rate;
      const receiveAmount = parseAmount(get().amount) * rate;
      set({
        rate,
        receiveAmount,
        fromCurrency: from,
        toCurrency: to,
        isConverting: false,
        conversionError: null,
      });
    } catch (error) {
      set({ isConverting: false, conversionError: error.message });
    }
  },
});
