import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { CaretDownIcon } from "@phosphor-icons/react";

export function TabListMobile({ tabs, value, onValueChange, className }) {
  const activeTab = tabs.find((tab) => tab.value === value);

  return (
    <div className={className}>
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full flex items-center justify-between px-4 py-2 bg-neutral-800/50 text-neutral-200 uppercase text-md border border-neutral-700 rounded-md" render={<button />}>
        {activeTab?.label || "Select Tab"}
        <CaretDownIcon className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[var(--anchor-width)] bg-neutral-800 rounded-lg">
        {tabs.map((tab) => (
          <DropdownMenuItem
            key={tab.value}
            onClick={() => onValueChange(tab.value)}
            className={`uppercase text-md text-neutral-100 ${tab.value === value ? 'border-l-2 border-accent-500 bg-accent-500/20' : ''}`}
          >
            {tab.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
    </div>
  );
}
