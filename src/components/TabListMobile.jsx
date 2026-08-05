import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { CaretDownIcon } from "@phosphor-icons/react";

export function TabListMobile({ tabs, value, onValueChange, className }) {
  const activeTab = tabs.find((tab) => tab.value === value);
    const favorites = useCurrencyStore((state) => state.favorites);
    const conversionLog = useCurrencyStore((state) => state.conversionLog);

  return (
    <div className={className}>
      <DropdownMenu>
        <DropdownMenuTrigger
          className="w-full flex items-center justify-between px-4 py-2 bg-neutral-800/50 text-neutral-200 uppercase text-md border border-neutral-700 rounded-md"
          render={<button />}
        >
          <span className="flex items-center gap-2">
            {activeTab?.label || "Select Tab"}
            {value === "favorites" && (
              <span className="bg-accent-800 text-accent-500 rounded-full px-2 text-xs">
                {favorites.length}
              </span>
            )}
            {value === "log" && (
              <span className="bg-accent-800 text-accent-500 rounded-full px-2 text-xs">
                {conversionLog.length}
              </span>
            )}
          </span>
          <CaretDownIcon className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-[var(--anchor-width)] bg-neutral-800 rounded-lg">
          {tabs.map((tab) => (
            <DropdownMenuItem
              key={tab.value}
              onClick={() => onValueChange(tab.value)}
              className={`uppercase text-md text-neutral-100 ${tab.value === value ? "border-l-2 border-accent-500 bg-accent-500/20" : ""}`}
            >
              <span className="flex w-full items-center justify-between">
                {tab.label}
                {tab.value === "favorites" && (
                  <span className="bg-accent-800 text-accent-500 rounded-full px-2 text-xs">
                    {favorites.length}
                  </span>
                )}
                {tab.value === "log" && (
                  <span className="bg-accent-800 text-accent-500 rounded-full px-2 text-xs">
                    {conversionLog.length}
                  </span>
                )}
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
