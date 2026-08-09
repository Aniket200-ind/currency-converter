//! src/store/useCurrencyStore.js

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createFavoriteSlice } from "./slices/favoriteSlice";
import { createLogConversionSlice } from "./slices/logConversionSlice";
import { createCompareListSlice } from "./slices/compareListSlice";
import { createHistoryChartRateSlice } from "./slices/historyChartRateSlice";
import { createConvertCurrencySlice } from "./slices/convertCurrencySlice";
import { createFetchAllCurrenciesSlice } from "./slices/fetchAllCurrencies";
import { createTickerDataSlice } from "./slices/tickerDataSlice";

export const useCurrencyStore = create(
  persist(
    (set, get) => ({
      ...createFetchAllCurrenciesSlice(set, get),
      ...createTickerDataSlice(set, get),
      ...createConvertCurrencySlice(set, get),
      ...createFavoriteSlice(set, get),
      ...createLogConversionSlice(set, get),
      ...createCompareListSlice(set, get),
      ...createHistoryChartRateSlice(set, get),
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
