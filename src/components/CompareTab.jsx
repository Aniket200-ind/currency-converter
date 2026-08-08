//! src/components/CompareTab.jsx

import { getCompareCurrencies } from "@/lib/compareCurrencies";
import displayFlag from "@/lib/currencyFlag";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { useEffect } from "react";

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
  } = useCurrencyStore();

  const compareCurrencies = getCompareCurrencies(fromCurrency);
  const compareCurrenciesLength = compareCurrencies.length;

  useEffect(() => {
    fetchCompareRates(fromCurrency);
  }, [fromCurrency]);

  if (isCompareLoading) {
    return <CompareListLoading />;
  }

  return (
    <section className="bg-neutral-800/50 rounded-xl border border-neutral-700/60 p-4 mt-4">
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
            />
          );
        })}
      </div>
    </section>
  );
};

function CompareListItem({
  fromCurrency,
  currencyCode,
  currencyName,
  amount,
  rate,
  isFavorite,
  onToggleFavorite,
}) {
  const convertedAmount = rate ? amount * rate : 0;

  return (
    <div className="flex items-center justify-between bg-neutral-800/80 p-3 border border-neutral-700/50 last:border-0 rounded-lg">
      <div className="flex items-center gap-5">
        <img
          src={displayFlag(currencyCode)}
          alt={`${currencyCode} flag`}
          className="w-6 h-6"
        />
        <div className="flex flex-col pr-10">
          <p className="text-neutral-300 text-base">{currencyCode}</p>
          <p className="text-neutral-500 text-xs">{currencyName}</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-base text-neutral-300">
            {convertedAmount.toFixed(2)}
          </p>
          <p className="text-neutral-500 text-xs">@ {rate?.toFixed(4)}</p>
        </div>

        <button
          type="button"
          aria-label={`Toggle favorite ${fromCurrency} to ${currencyCode}`}
          onClick={onToggleFavorite}
          className="bg-neutral-700 border border-accent-500 rounded-md p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent-500"
        >
          <img
            src={isFavorite ? "/icon-star-filled.svg" : "/icon-star.svg"}
            alt="Unfavorite"
          />
        </button>
      </div>
    </div>
  );
}

function CompareListLoading() {
  return (
    <section className="bg-neutral-800/50 rounded-xl border border-neutral-700/60 p-4 mt-4 animate-pulse">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex gap-5 items-center">
          <div className="h-4 w-24 rounded bg-neutral-700" />
          <div className="h-4 w-36 rounded bg-neutral-700" />
        </div>
        <div className="h-4 w-20 rounded bg-neutral-700" />
      </div>

      <div className="mt-4 space-y-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-neutral-800/80 p-3 border border-neutral-700/50 rounded-lg"
          >
            <div className="flex items-center gap-5">
              <div className="w-6 h-6 rounded-full bg-neutral-700" />
              <div className="space-y-2">
                <div className="h-4 w-16 rounded bg-neutral-700" />
                <div className="h-3 w-24 rounded bg-neutral-700/70" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="space-y-2 text-right">
                <div className="h-4 w-20 rounded bg-neutral-700" />
                <div className="h-3 w-16 rounded bg-neutral-700/70" />
              </div>
              <div className="h-10 w-10 rounded-md bg-neutral-700" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
