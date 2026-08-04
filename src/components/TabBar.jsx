//! src/components/TabBar.jsx

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function TabBar() {
  return (
    <Tabs defaultValue="history" className="mt-7 pb-2 border-b border-neutral-800">
      <TabsList variant="line" className="text-neutral-200 gap-4">
        <TabsTrigger value="history" className="uppercase cursor-pointer text-md">
          History
        </TabsTrigger>
        <TabsTrigger value="Compare" className="uppercase cursor-pointer text-md">
          Compare
        </TabsTrigger>
        <TabsTrigger value="Favorites" className="uppercase cursor-pointer text-md">
          Favorites
        </TabsTrigger>
        <TabsTrigger value="Log" className="uppercase cursor-pointer text-md">
          Log
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
