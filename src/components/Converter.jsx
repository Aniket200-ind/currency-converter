//! src/components/Converter.jsx
import { useId, useRef, useState } from "react";
import { useCurrencyStore } from "../store/useCurrencyStore";
import { formatAmount, formatEditableAmount, formatRate } from "../lib/format";
import { CurrencyPicker } from "./CurrencyPicker";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

useShallow;

export const Converter = () => {
  const sendId = useId();
  const receiveId = useId();
  const [editing, setEditing] = useState(false);
  const lastLogged = useRef(0);

  const {
    amount,
    fromCurrency,
    favorites,
    isConverting,
    logConversion,
    rate,
    receiveAmount,
    setAmount,
    swapCurrency,
    toggleFavoritePair,
    toCurrency,
  } = useCurrencyStore(
    useShallow((state) => ({
      amount: state.amount,
      fromCurrency: state.fromCurrency,
      favorites: state.favorites,
      isConverting: state.isConverting,
      logConversion: state.logConversion,
      rate: state.rate,
      receiveAmount: state.receiveAmount,
      setAmount: state.setAmount,
      swapCurrency: state.swapCurrency,
      toggleFavoritePair: state.toggleFavoritePair,
      toCurrency: state.toCurrency,
    })),
  );

  const displayAmount =
    editing || !Number.isFinite(Number(amount))
      ? amount
      : formatEditableAmount(Number(amount));

  const isFav = favorites.some(
    (pair) => pair.from === fromCurrency && pair.to === toCurrency,
  );

  const handleFavoriteClick = () => {
    if (fromCurrency === toCurrency) {
      toast.error("Cannot favorite the same currency pair");
      return;
    }
    toggleFavoritePair(fromCurrency, toCurrency);
  };

  const handleLog = () => {
    const now = Date.now();
    if (fromCurrency === toCurrency) {
      toast.error("Cannot log the same currency pair");
      return;
    }

    if (!receiveAmount || receiveAmount === 0) {
      toast.error("Enter a valid amount first");
      return;
    }

    if (now - lastLogged.current < 3000) {
      toast.error("Please wait before logging again");
      return;
    }
    logConversion(fromCurrency, toCurrency, amount, receiveAmount);
    lastLogged.current = now;
    toast.success("Conversion logged successfully");
  };

  return (
    <div className="space-y-3">
      <h2 className="uppercase font-bold text-neutral-200 tracking-wider">
        Check the rate
      </h2>
      <section
        aria-label="Currency converter"
        className="bg-neutral-800 px-4 rounded-xl"
      >
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-5">
          <Field label="Send" htmlFor={sendId} className="w-full">
            <input
              id={sendId}
              type="text"
              inputMode="decimal"
              pattern="[0-9]*"
              autoComplete="off"
              value={displayAmount}
              onChange={(e) => setAmount(e.target.value)}
              onFocus={() => setEditing(true)}
              onBlur={() => setEditing(false)}
              className="border-2 border-transparent min-w-0 flex-1 text-2xl font-bold leading-none tracking-[-0.0125em] tabular-nums outline-none placeholder:text-white sm:text-4xl text-white rounded-md focus-within:border-2 focus-within:border-accent-500/60"
              placeholder="0.00"
            />
            <CurrencyPicker type="from" />
          </Field>
          <button
            onClick={swapCurrency}
            className="outline-none cursor-pointer bg-neutral-700 rounded-xl p-4 border border-neutral-600/40 hover:border hover:border-accent-500 transition-transform duration-200 ease-in-out hover:rotate-180 active:border-accent-500 active:rotate-180 focus-visible:border-accent-500"
          >
            <img
              src="/icon-exchange.svg"
              alt="exchange icon"
              className="hidden md:block w-10"
            />
            <img
              src="/icon-exchange-vertical.svg"
              alt="exchange icon"
              className="md:hidden w-5"
            />
          </button>
          <Field label="Receive" htmlFor={receiveId} className="w-full">
            <input
              id={receiveId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={formatAmount(receiveAmount)}
              className={`border-2 border-transparent min-w-0 flex-1 text-2xl font-bold leading-none tracking-[-0.0125em] tabular-nums outline-none placeholder:text-accent-500 sm:text-4xl text-accent-500 rounded-md focus-within:border-2 focus-within:border-accent-500/60 transition-opacity ${isConverting ? "opacity-30 animate-pulse" : "opacity-100"}`}
              placeholder="0.00"
              readOnly
            />
            <CurrencyPicker type="to" />
          </Field>
        </div>
        <hr className="border-t border-neutral-600 border-dashed -mx-4 mt-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p
            className={`text-neutral-500 text-sm py-5 px-1 transition-opacity ${isConverting ? "opacity-30 animate-pulse" : "opacity-100"}`}
          >
            {`1 ${fromCurrency} = ${formatRate(rate)} ${toCurrency}`}
          </p>
          <div className="flex space-x-4 pb-4 sm:pb-0">
            <button
              onClick={handleFavoriteClick}
              className="flex justify-around items-center gap-2 uppercase bg-neutral-700 border border-neutral-600 text-neutral-200 text-sm pl-2 pr-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-neutral-700 tracking-wide outline-none focus-visible:border-accent-500"
            >
              {isFav ? (
                <img
                  src="/icon-star-filled.svg"
                  alt="Favorited"
                  className="w-5"
                />
              ) : (
                <img src="/icon-star.svg" alt="Favorite" className="w-5" />
              )}
              {isFav ? `Favorited` : `Favorite`}
            </button>
            <button
              onClick={handleLog}
              className="uppercase border border-accent-500 text-neutral-200 text-sm font-bold px-4 py-2 rounded-lg cursor-pointer hover:bg-accent-800/50 transition-all ease-in-out tracking-wide focus-visible:outline-2 focus-visible:outline-accent-500"
            >
              Log Conversion
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

function Field({ label, htmlFor, children, className = "" }) {
  return (
    <div
      className={`flex min-w-0 flex-col justify-end rounded-lg  bg-neutral-700 p-4 transition-colors focus-within:border-accent-500/60 hover:border-control-border focus-within:hover:border-accent/60  ${className}`}
    >
      <label
        htmlFor={htmlFor}
        className="block text-xs font-bold uppercase leading-5 tracking-widest text-label text-neutral-500"
      >
        {label}
      </label>
      <div className="flex items-center justify-between gap-3">{children}</div>
    </div>
  );
}
