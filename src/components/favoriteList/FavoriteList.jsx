//! src/components/FavoriteList.jsx

import { useCurrencyStore } from "@/store/useCurrencyStore";
import FavoriteListItem from "@/components/favoriteList/FavoriteListItem";
import { useShallow } from "zustand/react/shallow";

export const FavoriteList = () => {
  const {
    favorites,
    favoriteRates,
    isFavoriteRatesLoading,
    removeFavoritePair,
  } = useCurrencyStore(
    useShallow((state) => ({
      favorites: state.favorites,
      favoriteRates: state.favoriteRates,
      isFavoriteRatesLoading: state.isFavoriteRatesLoading,
      removeFavoritePair: state.removeFavoritePair,
    })),
  );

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
    <section className="bg-neutral-800 rounded-xl border border-neutral-600/40 p-4 mt-4">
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
