//! src/components/CurrencyPicker.jsx

import { useMemo } from "react";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxInput,
    ComboboxItem,
    ComboboxLabel,
    ComboboxList,
    ComboboxSeparator,
    ComboboxTrigger,
    ComboboxValue,
} from "./ui/combobox";
import displayFlag from "../lib/currencyFlag";
import { POPULAR_CURRENCY_CODES } from "../constants/flag";
import { useCurrencyStore } from "../store/useCurrencyStore";


// Make sure to give user a toaster, when same currencies are selected on both side of inputs [User react-hot-toast library which is installed]

export const CurrencyPicker = ({ type, currencies, selectedCurrency, onSelect }) => {
    const { fromCurrency, setFromCurrency } = useCurrencyStore();


  const groups = useMemo(() => {
    if (!currencies.length) return [];

    const popularItems = currencies.filter(
      (c) => POPULAR_CURRENCY_CODES.includes(c.iso_code)
    );
    const otherItems = currencies.filter(
      (c) => !POPULAR_CURRENCY_CODES.includes(c.iso_code)
    );

    return [
      { label: "Popular", items: popularItems },
      { label: "Other currencies", items: otherItems },
    ];
  }, [currencies]);

  return (
    <Combobox value={selectedCurrency} onValueChange={onSelect}>
      {/* Trigger Button */}
      <ComboboxTrigger className="flex items-center gap-2 px-3 py-2 bg-neutral-800 rounded-lg border border-neutral-700 hover:border-accent-500 transition-colors">
        {displayFlag(selectedCurrency) ? (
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
        <img src="/icon-chevron-down.svg" alt="" className="w-4 h-4" />
      </ComboboxTrigger>

      {/* Dropdown Content */}
      <ComboboxContent className="bg-neutral-800 border border-neutral-700 rounded-xl p-2 min-w-[280px]">
        {/* Search Input */}
        <ComboboxInput
          placeholder="Search currencies..."
          className="mb-2 w-full px-3 py-2 bg-neutral-700 rounded-lg text-white placeholder:text-neutral-500 outline-none"
        />
        <ComboboxEmpty className="text-neutral-500 text-center py-4">
          No currencies found.
        </ComboboxEmpty>

        {/* Currency List */}
        <ComboboxList className="max-h-64 overflow-y-auto">
          {groups.map((group) => (
            <ComboboxGroup key={group.label} items={group.items}>
              <ComboboxLabel className="text-neutral-500 text-xs uppercase px-2 py-2 flex justify-between">
                <span>{group.label}</span>
                <span>{group.items.length}</span>
              </ComboboxLabel>
              <ComboboxSeparator className="h-px bg-neutral-700 my-1" />
              <div className="flex flex-col">
                {group.items.map((item) => (
                  <ComboboxItem
                    key={item.iso_code}
                    value={item.iso_code}
                    className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-neutral-700 cursor-pointer"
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
                    <span className="text-white font-medium">{item.iso_code}</span>
                    <span className="text-neutral-500 text-sm truncate">
                      {item.name}
                    </span>
                  </ComboboxItem>
                ))}
              </div>
            </ComboboxGroup>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};
