//! src/components/FavoriteList.jsx

import { useCurrencyStore } from "@/store/useCurrencyStore";
import { formatPercent, formatRate } from "@/lib/format";

export const FavoriteList = () => {
  const {
    favorites,
    favoriteRates,
    isFavoriteRatesLoading,
    removeFavoritePair,
  } = useCurrencyStore();

  const favoritesCount = favorites.length;
  return favoritesCount === 0 ? (
    <section className="flex flex-col justify-center items-center space-y-2 mt-4">
      <h2 className="text-neutral-300 text-xl mt-10 tracking-wide">
        No pinned pairs yet
      </h2>
      <p className="text-neutral-500 text-sm tracking-wider text-center max-w-lg">
        Pin a pair to track its rate here. Tap the star icon on any conversion
        or comparison row.
      </p>
    </section>
  ) : (
    <section className="bg-neutral-800/50 rounded-xl border border-neutral-700/60 p-4 mt-4">
      <div className="flex items-center justify-between">
        <h2 className="text-neutral-300 text-lg sm:text-xl tracking-wide">
          Pinned pairs
        </h2>
        <p className="text-neutral-400 uppercase tracking-wide">
          {favoritesCount === 1
            ? `${favoritesCount} favorite`
            : `${favoritesCount} favorites`}
        </p>
      </div>
      <div className="mt-4 space-y-4">
        {favorites.map((item) => {
          const key = `${item.from}/${item.to}`;
          const rateData = favoriteRates[key];

          return (
            <FavoriteListItem
              key={key}
              from={item.from}
              to={item.to}
              rate={rateData?.rate}
              change={rateData?.change}
              error={rateData?.error}
              isLoading={isFavoriteRatesLoading && !rateData}
              onRemove={() => removeFavoritePair(item.from, item.to)}
            />
          );
        })}
      </div>
    </section>
  );
};

function FavoriteListItem({
  from,
  to,
  rate,
  change,
  error,
  isLoading,
  onRemove,
}) {
  const formattedRate = isLoading
    ? "…"
    : error
      ? "—"
      : `${formatRate(rate)}`;
  const formattedChange =
    isLoading || error || !Number.isFinite(change)
      ? "—"
      : formatPercent(change);

  return (
    <div className="flex bg-neutral-800/80 items-center justify-between p-3 border border-neutral-700/50 last:border-0 rounded-lg transition-all ease-in-out">
      {/* Favorite list item - Left side with currency codes */}
      <div>
        <p className="font-bold text-neutral-300 flex gap-2 text-sm">
          {from}
          <img src="/icon-arrow-right.svg" alt="Right arrow" />
          {to}
        </p>
      </div>
      {/* Favorite list item - Right side with rate, change and unfavorite button */}
      <div className="flex items-center gap-5">
        {/* Rate and change */ }
        <div className="flex flex-col items-end">
          <p className="text-neutral-300 text-sm">{formattedRate}</p>
          <span
            className={`${
              Number.isFinite(change) && change >= 0
                ? "text-green-500"
                : "text-red-500"
            } flex items-center text-[11px]`}
          >
            {Number.isFinite(change) && (
              <span aria-hidden="true">{change >= 0 ? "▲" : "▼"}</span>
            )}
            {formattedChange}
          </span>
        </div>
        <button
          type="button"
          className="bg-neutral-700 border border-accent-500 rounded-md p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent-500"
          aria-label={`Unpin ${from} to ${to}`}
          onClick={onRemove}
        >
          <img src="/icon-star-filled.svg" alt="Unfavorite" />
        </button>
      </div>
    </div>
  );
}
