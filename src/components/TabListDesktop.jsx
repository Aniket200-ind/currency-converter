//! src/components/TabListDesktop.jsx

import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCurrencyStore } from "@/store/useCurrencyStore";

export function TabListDesktop({ tabs, className }) {
  const favorites = useCurrencyStore((state) => state.favorites);
  const conversionLog = useCurrencyStore((state) => state.conversionLog);

  return (
    <div className={className}>
      <TabsList variant="line" className="text-neutral-200 gap-4">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="uppercase tracking-wider cursor-pointer text-md after:bg-accent-500 px-4 border border-transparent focus-visible:outline-none focus-visible:border-accent-500 focus-visible:ring-0"
          >
            {tab.label}
            {tab.value === "favorites" && (
              <span className="ml-2 bg-accent-800 text-accent-500 rounded-full w-7 px-1 text-xs">
                {favorites.length}
              </span>
            )}
            {tab.value === "log" && (
              <span className="ml-2 bg-accent-800 text-accent-500 rounded-full w-7 px-1 text-xs">
                {conversionLog.length}
              </span>
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </div>
  );
}
