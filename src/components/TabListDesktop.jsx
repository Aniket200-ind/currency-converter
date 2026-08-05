//! src/components/TabListDesktop.jsx

import { TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TabListDesktop({ tabs, className }) {
  return (
    <div className={className}>
    <TabsList variant="line" className="text-neutral-200 gap-4">
      {tabs.map((tab) => (
        <TabsTrigger
          key={tab.value}
          value={tab.value}
          className="uppercase tracking-wider cursor-pointer text-md after:bg-accent-500 px-4"
        >
          {tab.label}
        </TabsTrigger>
      ))}
    </TabsList>
    </div>
  );
}
