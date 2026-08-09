//! src/store/slices/fetchAllCurrencies.js

export const createFetchAllCurrenciesSlice = (set) => ({
  currencies: [],
  isLoading: false,
  error: null,

  async fetchCurrencies() {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch("https://api.frankfurter.dev/v2/currencies");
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
});
