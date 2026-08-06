//! src/components/LogList.jsx

import { downloadLogsAsCsv } from "@/lib/csvConverter";
import { formatTime } from "@/lib/format";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import toast from "react-hot-toast";

export const LogList = () => {
  const { conversionLog, clearLog, deleteLogEntry } = useCurrencyStore();
  const logCount = conversionLog.length;

  const handleCsvDownload = () => {
    downloadLogsAsCsv(conversionLog);
    toast.success("CSV file downloaded");
  };

  const handleClearLog = () => {
    clearLog();
    toast.success("Log cleared successfully");
  };

  return logCount === 0 ? (
    <section className="flex flex-col justify-center items-center space-y-2">
      <h2 className="text-neutral-300 text-xl mt-10 tracking-wide">
        No Conversions logged yet
      </h2>
      <p className="text-neutral-500 text-sm tracking-wider text-center max-w-lg">
        Every conversion is recorded here automatically when you tap LOG
        CONVERSION. Your log is private to this session and this browser.
      </p>
    </section>
  ) : (
    <section className="bg-neutral-800/50 rounded-xl border border-neutral-700/60 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-neutral-300 text-lg sm:text-xl tracking-wide">
          Conversion Log
        </h2>
        <div className="flex gap-5 items-center">
          <p className="text-neutral-400 uppercase tracking-wide">
            {logCount === 1 ? `${logCount} Log` : `${logCount} Logs`}
          </p>
          <button
            onClick={handleCsvDownload}
            className="text-neutral-300 uppercase bg-neutral-700/55 border border-neutral-700 px-3 py-1 rounded-md cursor-pointer"
          >
            Export
          </button>
          <button
            onClick={handleClearLog}
            className="text-neutral-300 uppercase bg-neutral-700/55 border border-neutral-700 px-3 py-1 rounded-md cursor-pointer"
          >
            Clear all
          </button>
        </div>
      </div>
      <div className="mt-4 space-y-4">
        {conversionLog.map((item) => (
          <LogListItem
            key={item.id}
            from={item.from}
            to={item.to}
            sendAmount={`${item.sendAmount} ${item.from}`}
            receiveAmount={`${item.receiveAmount} ${item.to}`}
            timestamp={item.timestamp}
            deleteLogEntry={() => deleteLogEntry(item.id)}
            formatTime={() => formatTime(item.timestamp)}
          />
        ))}
      </div>
    </section>
  );
};

function LogListItem({
  from,
  to,
  sendAmount,
  receiveAmount,
  timestamp,
  deleteLogEntry,
  formatTime,
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-neutral-800/80 border border-neutral-700/50 last:border-0 rounded-lg">
      <div className="flex items-center gap-10">
        <p className="text-neutral-500 text-xs">{formatTime(timestamp)}</p>
        <p className="font-bold text-neutral-300 flex gap-2 text-sm">
          {from}
          <img src="/icon-arrow-right.svg" alt="Right arrow" />
          {to}
        </p>
      </div>
      <div className="space-x-5">
        <span className="text-neutral-300 text-base">
          {Number(sendAmount.split(" ")[0])}
        </span>
        <span className="text-accent-500 text-base">
          {Number(receiveAmount.split(" ")[0]).toFixed(2)}
        </span>
        <button
          type="button"
          onClick={deleteLogEntry}
          className="border border-neutral-700 rounded-md p-2 cursor-pointer hover:bg-red-500"
        >
          <img src="/icon-delete.svg" alt="Delete" />
        </button>
      </div>
    </div>
  );
}
