//! src/components/TabView.jsx

import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useState } from "react";
import { CompareTab } from "./compareTab/CompareTab";
import { FavoriteList } from "./favoriteList/FavoriteList";
import { HistoryTab } from "./historyTab/HistoryTab";
import { LogList } from "./LogList";
import { TabListDesktop } from "./TabListDesktop";
import { TabListMobile } from "./TabListMobile";

const tabs = [
  { value: "history", label: "History" },
  { value: "compare", label: "Compare" },
  { value: "favorites", label: "Favorites" },
  { value: "log", label: "Log" },
];

export function TabView() {
  const [value, setValue] = useState("history");

  return (
    <Tabs value={value} onValueChange={setValue} className="mt-7">
      <TabListMobile
        tabs={tabs}
        value={value}
        onValueChange={setValue}
        className="md:hidden"
      />
      <TabListDesktop
        tabs={tabs}
        className="hidden md:block border-b border-neutral-800 pb-2"
      />
      <TabsContent value="history">
        <HistoryTab />
      </TabsContent>
      <TabsContent value="compare">
        <CompareTab />
      </TabsContent>
      <TabsContent value="favorites">
        <FavoriteList />
      </TabsContent>
      <TabsContent value="log">
        <LogList />
      </TabsContent>
    </Tabs>
  );
}
