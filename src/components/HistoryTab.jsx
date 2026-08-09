//! src/components/HistoryTab.jsx

import { calculateHistoryStats } from "@/lib/calculateHistoricalData";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { useEffect, useState } from "react";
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

const GRID = "rgb(61, 61, 61)";
const TICK = {
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: 10,
  fill: "rgb(157, 157, 157)",
};

export const HistoryTab = () => {
  const {
    historyData,
    isHistoryDataLoading,
    historyDataError,
    fromCurrency,
    toCurrency,
    fetchHistoryRates,
  } = useCurrencyStore();

  // BUild loader for the chart

  const [dateRange, setDateRange] = useState("1m");

  const { open, last, change, percentageChange, sortedData } =
    calculateHistoryStats(historyData);

  useEffect(() => {
    fetchHistoryRates(fromCurrency, toCurrency, dateRange);
  }, [fromCurrency, toCurrency, dateRange]);

  return (
    <section className="mt-4 space-y-5">
      {/* Card grid */}
      <div className="grid grid-cols-4 gap-y-5 gap-x-2 sm:gap-x-4 sm:grid-cols-6">
        <div className="col-span-2 sm:col-span-1 bg-neutral-800 rounded-xl w-full py-2 px-6 border border-neutral-700 flex flex-col justify-center items-start gap-2">
          <h2 className="uppercase text-sm text-neutral-500 tracking-wider">
            Open
          </h2>
          <p className="text-neutral-300 font-bold text-lg tracking-wider">
            {open.toFixed(4)}
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-neutral-800 rounded-xl w-full py-2 px-6 border border-neutral-700 flex flex-col justify-center items-start gap-2">
          <h2 className="uppercase text-sm text-neutral-500 tracking-wider">
            Last
          </h2>
          <p className="text-neutral-300 font-bold text-lg tracking-wider">
            {last.toFixed(4)}
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-neutral-800 rounded-xl w-full py-2 px-6 border border-neutral-700 flex flex-col justify-center items-start gap-2">
          <h2 className="uppercase text-sm text-neutral-500 tracking-wider">
            Change
          </h2>
          <p
            className={`font-bold text-lg ${
              change > 0
                ? "text-green-500"
                : change < 0
                  ? "text-red-500"
                  : "text-neutral-300"
            }`}
          >
            {change.toFixed(4)}
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-neutral-800 rounded-xl w-full py-2 px-3 border border-neutral-700 flex flex-col justify-center items-start gap-2">
          <h2 className="uppercase text-sm text-neutral-500 tracking-wider">
            % Change
          </h2>
          <p
            className={`font-bold text-lg ${
              percentageChange > 0
                ? "text-green-500"
                : percentageChange < 0
                  ? "text-red-500"
                  : "text-neutral-300"
            } tracking-wider`}
          >
            {percentageChange > 0 ? "▲ " : percentageChange < 0 ? "▼ " : "= "}
            {percentageChange.toFixed(2)}%
          </p>
        </div>
        <div className="col-span-4 sm:col-span-2 flex sm:items-end sm:justify-end">
          <DateRangePicker
            periods={["1d", "1w", "1m", "3m", "1y", "5y"]}
            onChange={setDateRange}
            activePeriod={dateRange}
          />
        </div>
      </div>

      {/* Chart */}
      <div 
      tabIndex={0}
      className="mt-4 bg-neutral-800 rounded-2xl border border-neutral-600/40 p-4 focus-visible:outline-none focus-visible:border-accent-500">
        <div className="flex items-center justify-between mb-2">
          <h2 className="uppercase text-base font-bold tracking-wider text-neutral-200">
            {fromCurrency}/{toCurrency}
          </h2>
          <p className="text-neutral-500 text-sm tracking-wider">
            {last.toFixed(4)} ·{" "}
            {formatHeaderTimestamp(sortedData[sortedData.length - 1]?.date)}
          </p>
        </div>
        <ResponsiveContainer
          width="100%"
          minHeight={300}
        >
          <AreaChart
            data={sortedData}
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
    </section>
  );
};

function DateRangePicker({ activePeriod, periods, onChange }) {
  return (
    <div className="flex bg-neutral-800 rounded-xl w-full sm:w-fit border border-neutral-700">
      {periods.map((period) => (
        <button
          key={period}
          type="button"
          onClick={() => onChange(period)}
          className={`font-bold uppercase py-3 px-4 rounded-md text-neutral-300 cursor-pointer focus-visible:outline-none border border-transparent focus-visible:border-accent-500 w-full ${activePeriod === period ? "bg-neutral-600/45" : ""}`}
        >
          {period}
        </button>
      ))}
    </div>
  );
}
