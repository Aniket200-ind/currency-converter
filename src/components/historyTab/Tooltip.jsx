//! src/components/historyTab/Tooltip.jsx

import { formatTooltipDate } from "@/lib/format";

export function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  const rate = payload[0].value;

  return (
    <div className="bg-neutral-900/95 backdrop-blur-sm border border-neutral-700 rounded-xl px-4 py-3 shadow-lg shadow-black/50 min-w-[140px]">
      <p className="text-[10px] uppercase tracking-wider text-neutral-500 mb-1.5 whitespace-nowrap">
        {formatTooltipDate(label)}
      </p>
      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{
            backgroundColor: "var(--color-accent-500)",
            boxShadow: "0 0 6px var(--color-accent-500)",
          }}
        />
        <span className="text-neutral-200 font-bold text-base tracking-wide tabular-nums">
          {rate.toFixed(4)}
        </span>
      </div>
    </div>
  );
}
