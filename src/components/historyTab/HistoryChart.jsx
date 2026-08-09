//! src/components/historyTab/HistoryChart.jsx

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./Tooltip";
import { formatDateTick, formatHeaderTimestamp } from "@/lib/format";
import { memo } from "react";

const GRID = "rgb(61, 61, 61)";
const TICK = {
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: 10,
  fill: "rgb(157, 157, 157)",
};

const HistoryChart = memo(function HistoryChart({
  data,
  fromCurrency,
  toCurrency,
  last,
}) {
  return (
    <div
      tabIndex={0}
      className="mt-4 bg-neutral-800 rounded-2xl border border-neutral-600/40 p-4 focus-visible:outline-none focus-visible:border-accent-500"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="uppercase text-base font-bold tracking-wider text-neutral-200">
          {fromCurrency}/{toCurrency}
        </h2>
        <p className="text-neutral-500 text-sm tracking-wider">
          {Number(last).toFixed(4)} ·{" "}
          {formatHeaderTimestamp(data[data.length - 1]?.date)}
        </p>
      </div>
      <ResponsiveContainer width="100%" minHeight={300}>
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, bottom: 4, left: 8 }}
        >
          <defs>
            <linearGradient id="rateFill" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-accent-500)"
                stopOpacity={0.28}
              />
              <stop
                offset="100%"
                stopColor="var(--color-accent-500)"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            horizontal
            vertical={false}
            strokeDasharray="4 4"
            stroke={GRID}
          />
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={TICK}
            tickFormatter={formatDateTick}
            minTickGap={64}
            tickMargin={10}
          />
          <YAxis
            orientation="left"
            domain={["dataMin", "dataMax"]}
            tickCount={3}
            axisLine={false}
            tickLine={false}
            width={56}
            tick={TICK}
            tickFormatter={(v) => v.toFixed(4)}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: GRID, strokeWidth: 1, strokeDasharray: "4 4" }}
          />
          <Area
            type="monotone"
            dataKey="rate"
            stroke="var(--color-accent-500)"
            strokeWidth={1.5}
            fill="url(#rateFill)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

export default HistoryChart;
