//! src/store/useCurrencyStore.js

import { getCompareCurrencies } from "@/lib/compareCurrencies";
import { format, subDays, subMonths, subYears } from "date-fns";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { parseAmount } from "../lib/format";

const favoritePairKey = (from, to) => `${from}/${to}`;

export const useCurrencyStore = create(
  persist(
    (set, get) => ({
      currencies: [],
      isLoading: false,
      error: null,

      // Fetch all available currencies from the Frankfurter API
      async fetchCurrencies() {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch(
            "https://api.frankfurter.dev/v2/currencies",
          );
          if (!response.ok) {
            set({ isLoading: false, error: "Network response was not ok" });
            return;
          }
          const data = await response.json();
          set({ currencies: data, isLoading: false, error: null });
        } catch (error) {
          set({ isLoading: false, error: error.message });
        }
      },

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
          const uniqueDates = [
            ...new Set(data.map((item) => item.date)),
          ].sort();
          const latestDate = uniqueDates[uniqueDates.length - 1];
          const previousDate = uniqueDates[uniqueDates.length - 2];

          const latestData = data.filter((item) => item.date === latestDate);
          const previousData = data.filter(
            (item) => item.date === previousDate,
          );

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

      // Convert a currency amount to another currency using the Frankfurter API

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
            set({ isConverting: false, error: "Network response was not ok" });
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

      favorites: [],
      conversionLog: [],

      addFavoritePair(from, to) {
        const exists = get().favorites.some(
          (pair) => pair.from === from && pair.to === to,
        );
        if (!exists) {
          set({ favorites: [...get().favorites, { from, to }] });
          get().fetchFavoriteRates();
        }
      },

      removeFavoritePair(from, to) {
        const key = favoritePairKey(from, to);
        const { [key]: _removed, ...remainingRates } = get().favoriteRates;

        set({
          favorites: get().favorites.filter(
            (pair) => !(pair.from === from && pair.to === to),
          ),
          favoriteRates: remainingRates,
        });
      },

      isFavoritePair(from, to) {
        return get().favorites.some(
          (pair) => pair.from === from && pair.to === to,
        );
      },

      toggleFavoritePair(from, to) {
        if (get().isFavoritePair(from, to)) {
          get().removeFavoritePair(from, to);
        } else {
          get().addFavoritePair(from, to);
        }
      },

      favoriteRates: {},
      isFavoriteRatesLoading: false,
      favoriteRatesError: null,

      async fetchFavoriteRates() {
        const { favorites } = get();

        if (favorites.length === 0) {
          set({
            favoriteRates: {},
            isFavoriteRatesLoading: false,
            favoriteRatesError: null,
          });
          return;
        }

        const pastDateStr = format(subDays(new Date(), 5), "yyyy-MM-dd");

        set({ isFavoriteRatesLoading: true, favoriteRatesError: null });

        try {
          const results = await Promise.all(
            favorites.map(async ({ from, to }) => {
              const key = favoritePairKey(from, to);

              try {
                const response = await fetch(
                  `https://api.frankfurter.dev/v2/rates?from=${pastDateStr}&base=${from}&quotes=${to}`,
                );

                if (!response.ok) {
                  return { key, error: "Could not fetch rate for this pair" };
                }

                const data = await response.json();

                if (!Array.isArray(data) || data.length === 0) {
                  return { key, error: "No rate data available" };
                }

                const uniqueDates = [
                  ...new Set(data.map((item) => item.date)),
                ].sort();
                const latestDate = uniqueDates[uniqueDates.length - 1];
                const previousDate = uniqueDates[uniqueDates.length - 2];

                const latestRate = data.find(
                  (item) => item.date === latestDate,
                )?.rate;
                const previousRate = data.find(
                  (item) => item.date === previousDate,
                )?.rate;

                const percentageChange = previousRate
                  ? ((latestRate - previousRate) / previousRate) * 100
                  : 0;

                return {
                  key,
                  rate: latestRate,
                  change: Number(percentageChange.toFixed(2)),
                };
              } catch (error) {
                return { key, error: error.message };
              }
            }),
          );

          const favoriteRates = {};
          for (const result of results) {
            const { key, ...entry } = result;
            favoriteRates[key] = entry;
          }

          set({
            favoriteRates,
            isFavoriteRatesLoading: false,
            favoriteRatesError: null,
          });
        } catch (error) {
          set({
            isFavoriteRatesLoading: false,
            favoriteRatesError: error.message,
          });
        }
      },

      logConversion(from, to, sendAmount, receiveAmount) {
        const entry = {
          id: crypto.randomUUID(),
          from,
          to,
          sendAmount,
          receiveAmount,
          rate: get().rate,
          timestamp: new Date().toISOString(),
        };
        set({ conversionLog: [entry, ...get().conversionLog] });
      },

      clearLog() {
        set({ conversionLog: [] });
      },

      deleteLogEntry(id) {
        set({
          conversionLog: get().conversionLog.filter((entry) => entry.id !== id),
        });
      },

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
    }),

    {
      name: "fx-checker-storage",
      partialize: (state) => ({
        favorites: state.favorites,
        conversionLog: state.conversionLog,
      }),
    },
  ),
);
