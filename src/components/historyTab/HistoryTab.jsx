//! src/components/historyTab/HistoryTab.jsx

import { calculateHistoryStats } from "@/lib/calculateHistoricalData";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import { useEffect, useMemo, useState } from "react";
import { HistoryTabSkeleton } from "./HistoryTabSkeleton";
import DateRangePicker from "./DateRangePicker";
import HistoryChart from "./HistoryChart";
import { useShallow } from "zustand/react/shallow";

export const HistoryTab = () => {
  const {
    historyData,
    isHistoryDataLoading,
    historyDataError,
    fromCurrency,
    toCurrency,
    fetchHistoryRates,
  } = useCurrencyStore(
    useShallow((state) => ({
      historyData: state.historyData,
      isHistoryDataLoading: state.isHistoryDataLoading,
      historyDataError: state.historyDataError,
      fromCurrency: state.fromCurrency,
      toCurrency: state.toCurrency,
      fetchHistoryRates: state.fetchHistoryRates,
    })),
  );

  const [dateRange, setDateRange] = useState("1m");

  const historyStats = useMemo(
    () => calculateHistoryStats(historyData),
    [historyData],
  );

  const { open, last, change, percentageChange, sortedData } = historyStats;

  useEffect(() => {
    fetchHistoryRates(fromCurrency, toCurrency, dateRange);
  }, [fromCurrency, toCurrency, dateRange]);

  if (isHistoryDataLoading) {
    return <HistoryTabSkeleton />;
  }

  if (historyDataError) {
    return (
      <HistoryTabError
        message={historyDataError}
        onRetry={() => fetchHistoryRates(fromCurrency, toCurrency, dateRange)}
      />
    );
  }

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
      <HistoryChart
        data={sortedData}
        fromCurrency={fromCurrency}
        toCurrency={toCurrency}
        last={last}
      />
    </section>
  );
};

function HistoryTabError({ message, onRetry }) {
  return (
    <section className="mt-4 space-y-5">
      <div className="mt-4 bg-neutral-800 rounded-2xl border border-neutral-600/40 p-4">
        <div className="flex flex-col items-center justify-center text-center gap-3 h-[300px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgb(239 68 68)"
            strokeWidth="1.5"
            className="w-10 h-10"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
            />
          </svg>
          <p className="text-neutral-200 font-bold tracking-wide">
            Couldn&apos;t load exchange rate history
          </p>
          <p className="text-neutral-500 text-sm max-w-sm">
            {message ||
              "Something went wrong while fetching the data. Please try again."}
          </p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="mt-1 uppercase font-bold text-sm tracking-wider py-2 px-5 rounded-lg bg-neutral-700 hover:bg-neutral-600 text-neutral-200 cursor-pointer border border-neutral-600/40 focus-visible:outline-none focus-visible:border-accent-500 transition-colors"
            >
              Retry
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
