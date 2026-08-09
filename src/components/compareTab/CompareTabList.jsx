//! src/components/compareTab/CompareTabList.jsx

import displayFlag from "@/lib/currencyFlag";
import CompareListLoading from "./CompareTabListSkeleton";

export default function CompareListItem({
  fromCurrency,
  currencyCode,
  currencyName,
  amount,
  rate,
  isFavorite,
  onToggleFavorite,
  isCompareLoading,
}) {
  const convertedAmount = rate ? amount * rate : 0;

  if (isCompareLoading) {
    return <CompareListLoading />;
  }

  return (
    <div className="flex items-center justify-between bg-neutral-700/80 p-3 border border-neutral-600/50 last:border-0 rounded-lg">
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
