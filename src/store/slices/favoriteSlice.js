//! src/store/slices/favoriteSlice.js

import { format, subDays } from "date-fns";

const favoritePairKey = (from, to) => `${from}/${to}`;

export const createFavoriteSlice = (set, get) => ({
  favorites: [],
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
    return get().favorites.some((pair) => pair.from === from && pair.to === to);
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
});
