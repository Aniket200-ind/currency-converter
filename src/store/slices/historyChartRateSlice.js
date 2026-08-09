//! src/store/slices/historyChartRateSlice.js

import { format, subDays, subMonths, subYears } from "date-fns";

export const createHistoryChartRateSlice = (set) => ({
  historyData: [],
  isHistoryDataLoading: false,
  historyDataError: null,

  async fetchHistoryRates(fromCurrency, toCurrency, dateRange) {
    let startDate;
    let today = new Date();

    switch (dateRange) {
      case "1d":
        startDate = format(subDays(today, 1), "yyyy-MM-dd");
        break;
      case "1w":
        startDate = format(subDays(today, 7), "yyyy-MM-dd");
        break;
      case "1m":
        startDate = format(subMonths(today, 1), "yyyy-MM-dd");
        break;
      case "3m":
        startDate = format(subMonths(today, 3), "yyyy-MM-dd");
        break;
      case "1y":
        startDate = format(subYears(today, 1), "yyyy-MM-dd");
        break;

      case "5y":
        startDate = format(subYears(today, 5), "yyyy-MM-dd");
        break;

      default:
        set({
          isHistoryDataLoading: false,
          historyDataError: "Invalid history date range",
        });
        return;
    }

    set({
      isHistoryDataLoading: true,
      historyDataError: null,
    });

    const shouldGroup = dateRange === "1y" || dateRange === "5y";

    const groupParam = shouldGroup ? "&group=month" : "";

    const url = `https://api.frankfurter.dev/v2/rates?from=${startDate}&base=${fromCurrency}&quotes=${toCurrency}${groupParam}`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        set({
          isHistoryDataLoading: false,
          historyDataError: "Network response for History Data was not ok",
        });
        return;
      }

      const data = await response.json();

      set({
        historyData: data,
        isHistoryDataLoading: false,
        historyDataError: null,
      });
    } catch (error) {
      set({
        isHistoryDataLoading: false,
        historyDataError: error.message,
      });
    }
  },
});
