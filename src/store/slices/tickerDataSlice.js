//! src/store/slices/tickerDataSlice.js

import { format, subDays } from "date-fns";

export const createTickerDataSlice = (set) => ({
  tickerData: [],
  isTickerLoading: false,
  tickerError: null,

  // Fetch ticker data for the last 5 days from the Frankfurter API
  async fetchTickerData() {
    let pastDateStr = format(subDays(new Date(), 5), "yyyy-MM-dd");

    set({ isTickerLoading: true, tickerError: null });
    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v2/rates?base=INR&from=${pastDateStr}`,
      );
      if (!response.ok) {
        set({
          isTickerLoading: false,
          tickerError: "Network response for Ticker Data was not ok",
        });
        return;
      }
      const data = await response.json();
      const uniqueDates = [...new Set(data.map((item) => item.date))].sort();
      const latestDate = uniqueDates[uniqueDates.length - 1];
      const previousDate = uniqueDates[uniqueDates.length - 2];

      const latestData = data.filter((item) => item.date === latestDate);
      const previousData = data.filter((item) => item.date === previousDate);

      const previousRatesMap = {};
      previousData.forEach((item) => {
        previousRatesMap[item.quote] = item.rate;
      });

      const tickerData = latestData.map((item) => {
        const latestRate = item.rate;
        const previousRate = previousRatesMap[item.quote];
        const percentageChange = previousRate
          ? ((latestRate - previousRate) / previousRate) * 100
          : 0;
        return {
          code: item.quote,
          rate: latestRate,
          change: percentageChange.toFixed(2),
        };
      });

      set({ tickerData, isTickerLoading: false, tickerError: null });
    } catch (error) {
      set({ isTickerLoading: false, tickerError: error.message });
    }
  },
});
