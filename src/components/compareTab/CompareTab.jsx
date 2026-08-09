//! src/components/CompareTab.jsx

import { getCompareCurrencies } from "@/lib/compareCurrencies";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { useEffect } from "react";
import CompareListItem from "./CompareTabList";
import { useShallow } from "zustand/react/shallow";

export const CompareTab = () => {
  const {
    fromCurrency,
    amount,
    compareRates,
    fetchCompareRates,
    currencies,
    favorites,
    isCompareLoading,
    toggleFavoritePair,
  } = useCurrencyStore(
    useShallow((state) => ({
      fromCurrency: state.fromCurrency,
      amount: state.amount,
      compareRates: state.compareRates,
      fetchCompareRates: state.fetchCompareRates,
      currencies: state.currencies,
      favorites: state.favorites,
      isCompareLoading: state.isCompareLoading,
      toggleFavoritePair: state.toggleFavoritePair,
    })),
  );

  const compareCurrencies = getCompareCurrencies(fromCurrency);
  const compareCurrenciesLength = compareCurrencies.length;

  useEffect(() => {
    fetchCompareRates(fromCurrency);
  }, [fromCurrency]);

  return (
    <section className="bg-neutral-800 rounded-xl border border-neutral-600/40 p-4 mt-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex gap-5 items-center">
          <p className="uppercase text-sm text-neutral-500">Multi-Currency</p>
          <p className="uppercase text-neutral-300 text-base">
            {amount} from {fromCurrency}
          </p>
        </div>
        <p className="text-neutral-500">{compareCurrenciesLength} pairs</p>
      </div>

      <div className="mt-4 space-y-4">
        {compareCurrencies.map((currencyCode) => {
          const currency = currencies.find(
            (currency) => currency.iso_code === currencyCode,
          );

          return (
            <CompareListItem
              key={currencyCode}
              fromCurrency={fromCurrency}
              currencyCode={currencyCode}
              currencyName={currency?.name}
              amount={Number(amount)}
              rate={compareRates[currencyCode]}
              isFavorite={favorites.some(
                (pair) =>
                  pair.from === fromCurrency && pair.to === currencyCode,
              )}
              onToggleFavorite={() =>
                toggleFavoritePair(fromCurrency, currencyCode)
              }
              isCompareLoading={isCompareLoading}
            />
          );
        })}
      </div>
    </section>
  );
};
