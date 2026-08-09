//! src/store/slices/compareListSlice.js

import { getCompareCurrencies } from "@/lib/compareCurrencies";

export const createCompareListSlice = (set) => ({
  compareRates: {},
  isCompareLoading: false,
  compareError: null,

  async fetchCompareRates(fromCurrency) {
    const compareCurrencies = getCompareCurrencies(fromCurrency);

    if (compareCurrencies.length === 0) {
      set({
        compareRates: {},
        isCompareLoading: false,
        compareError: null,
      });
      return;
    }

    set({
      isCompareLoading: true,
      compareError: null,
    });

    try {
      const results = await Promise.all(
        compareCurrencies.map(async (currencyCode) => {
          const response = await fetch(
            `https://api.frankfurter.dev/v2/rate/${fromCurrency}/${currencyCode}`,
          );

          if (!response.ok) {
            throw new Error(`Failed to fetch ${currencyCode}`);
          }

          const data = await response.json();

          return {
            code: currencyCode,
            rate: data.rate,
          };
        }),
      );

      const compareRates = {};

      results.forEach((item) => {
        compareRates[item.code] = item.rate;
      });

      set({
        compareRates,
        isCompareLoading: false,
        compareError: null,
      });
    } catch (error) {
      set({
        isCompareLoading: false,
        compareError: error.message,
      });
    }
  },
});
