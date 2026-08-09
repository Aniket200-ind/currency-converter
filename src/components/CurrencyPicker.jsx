//! src/components/CurrencyPicker.jsx

import { useMemo, useState, useRef, useEffect } from "react";
import { POPULAR_CURRENCY_CODES, FLAG_MAP } from "../constants/flag";
import displayFlag from "../lib/currencyFlag";
import { useCurrencyStore } from "../store/useCurrencyStore";
import { useShallow } from "zustand/react/shallow";

export const CurrencyPicker = ({ type }) => {
  const {
    currencies,
    fromCurrency,
    toCurrency,
    setFromCurrency,
    setToCurrency,
  } = useCurrencyStore(
    useShallow((state) => ({
      currencies: state.currencies,
      fromCurrency: state.fromCurrency,
      toCurrency: state.toCurrency,
      setFromCurrency: state.setFromCurrency,
      setToCurrency: state.setToCurrency,
    })),
  );

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const selectedCurrency = type === "from" ? fromCurrency : toCurrency;

  const groups = useMemo(() => {
    if (!currencies || !currencies.length) return [];

    const currenciesWithFlags = currencies.filter((c) => FLAG_MAP[c.iso_code]);

    const filtered = search
      ? currenciesWithFlags.filter(
          (c) =>
            c.iso_code.toLowerCase().includes(search.toLowerCase()) ||
            c.name?.toLowerCase().includes(search.toLowerCase()),
        )
      : currenciesWithFlags;

    const popularItems = filtered.filter((c) =>
      POPULAR_CURRENCY_CODES.includes(c.iso_code),
    );
    const otherItems = filtered.filter(
      (c) => !POPULAR_CURRENCY_CODES.includes(c.iso_code),
    );

    const result = [];
    if (popularItems.length > 0) {
      result.push({ label: "Popular", items: popularItems });
    }
    if (otherItems.length > 0) {
      result.push({ label: "Other currencies", items: otherItems });
    }
    return result;
  }, [currencies, search]);

  const handleSelect = (code) => {
    if (type === "from") {
      setFromCurrency(code);
    } else {
      setToCurrency(code);
    }
    setIsOpen(false);
    setSearch("");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus input when opening
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setSearch("");
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-neutral-600/45 rounded-lg border border-neutral-600 hover:border-accent-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:border-accent-500"
      >
        {FLAG_MAP[selectedCurrency] ? (
          <img
            src={displayFlag(selectedCurrency)}
            alt={selectedCurrency}
            className="w-5 h-5 rounded-full"
          />
        ) : (
          <div className="w-5 h-5 rounded-full bg-neutral-600 flex items-center justify-center text-xs">
            🌐
          </div>
        )}
        <span className="text-white font-medium">{selectedCurrency}</span>
        <img
          src="/icon-chevron-down.svg"
          alt="Toggle dropdown"
          className={`w-4 h-4 text-neutral-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-neutral-800 border border-neutral-600/50 rounded-md p-2 sm:min-w-80 z-50 shadow-xl">
          <div className="relative mb-2">
            <img
              src="/icon-search.svg"
              alt="Search"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none"
            />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search currencies..."
              className="w-full pl-9 pr-3 py-2 bg-neutral-800 border border-neutral-500 rounded text-xs text-white placeholder:text-neutral-500 outline-none focus-visible:border-accent-500"
            />
          </div>

          {/* Currency List */}
          <div className="max-h-80 overflow-y-auto scrollbar-none">
            {groups.length === 0 ? (
              <p className="text-neutral-500 text-center py-4">
                No currencies found.
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.label}>
                  <div className="flex justify-between text-neutral-500 text-xs uppercase px-2 py-2">
                    <span>{group.label}</span>
                    <span>{group.items.length}</span>
                  </div>
                  <div className="h-px bg-neutral-700 my-1" />
                  <div className="flex flex-col">
                    {group.items.map((item) => (
                      <button
                        key={item.iso_code}
                        type="button"
                        onClick={() => handleSelect(item.iso_code)}
                        className={`flex items-center gap-2 px-2 py-2 rounded cursor-pointer transition-colors w-full text-left border outline-none focus-visible:border-accent-500 ${
                          item.iso_code === selectedCurrency
                            ? "border-accent-500"
                            : "border-transparent hover:border-neutral-500"
                        }`}
                      >
                        {displayFlag(item.iso_code) ? (
                          <img
                            src={displayFlag(item.iso_code)}
                            alt={item.iso_code}
                            className="w-5 h-5 rounded-full"
                          />
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-neutral-600 flex items-center justify-center text-xs">
                            🌐
                          </div>
                        )}
                        <span className="text-white font-medium">
                          {item.iso_code}
                        </span>
                        <span className="text-neutral-500 text-sm truncate flex-1">
                          {item.name}
                        </span>
                        {item.iso_code === selectedCurrency && (
                          <img
                            src="/icon-check.svg"
                            alt="Selected"
                            className="w-4 h-4"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
