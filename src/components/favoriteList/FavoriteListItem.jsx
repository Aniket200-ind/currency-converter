//! src/components/favoriteList/FavoriteListItem.jsx

import { formatPercent, formatRate } from "@/lib/format";

export default function FavoriteListItem({
  from,
  to,
  rate,
  change,
  error,
  isLoading,
  onRemove,
}) {
  const formattedRate = isLoading ? "…" : error ? "—" : `${formatRate(rate)}`;
  const formattedChange =
    isLoading || error || !Number.isFinite(change)
      ? "—"
      : formatPercent(change);

  return (
    <div className="flex bg-neutral-700/80 items-center justify-between p-3 border border-neutral-600/50 rounded-lg transition-all ease-in-out">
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
        {/* Rate and change */}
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
