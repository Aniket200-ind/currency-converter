//! src/components/LogList.jsx

import { downloadLogsAsCsv } from "@/lib/csvConverter";
import { formatTime } from "@/lib/format";
import { useCurrencyStore } from "@/store/useCurrencyStore";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

export const LogList = () => {
  const { conversionLog, clearLog, deleteLogEntry } = useCurrencyStore(
    useShallow((state) => ({
      conversionLog: state.conversionLog,
      clearLog: state.clearLog,
      deleteLogEntry: state.deleteLogEntry,
    })),
  );
  const logCount = conversionLog.length;

  const handleCsvDownload = () => {
    downloadLogsAsCsv(conversionLog);
    toast.success("CSV file downloaded");
  };

  const handleClearLog = () => {
    clearLog();
    toast.success("Log cleared successfully");
  };

  const handleDeleteLogEntry = (id) => {
    deleteLogEntry(id);
    toast.success("Log entry deleted");
  };

  return logCount === 0 ? (
    <section className="flex flex-col justify-center items-center space-y-2 mt-4">
      <h2 className="text-neutral-300 text-xl mt-10 tracking-wide">
        No Conversions logged yet
      </h2>
      <p className="text-neutral-500 text-sm tracking-wider text-center max-w-lg">
        Every conversion is recorded here automatically when you tap LOG
        CONVERSION. Your log is private to this session and this browser.
      </p>
    </section>
  ) : (
    <section className="bg-neutral-800 rounded-xl border border-neutral-600/40 p-3 sm:p-4 mt-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <h2 className="text-neutral-300 text-base sm:text-xl tracking-wide">
          Conversion Log
        </h2>
        <div className="flex flex-wrap justify-between items-center gap-2 sm:gap-5">
          <p className="text-neutral-400 uppercase tracking-wide text-xs sm:text-sm">
            {logCount === 1 ? `${logCount} Log` : `${logCount} Logs`}
          </p>
          <div className="space-x-3">
            <button
              onClick={handleCsvDownload}
              className="text-neutral-300 uppercase bg-neutral-700 border border-neutral-600 px-2.5 sm:px-3 py-1 rounded-md cursor-pointer text-xs sm:text-sm focus-visible:outline-none focus-visible:border-accent-500"
            >
              Export
            </button>
            <button
              onClick={handleClearLog}
              className="text-neutral-300 uppercase bg-neutral-700 border border-neutral-600 px-2.5 sm:px-3 py-1 rounded-md cursor-pointer text-xs sm:text-sm focus-visible:outline-none focus-visible:border-accent-500"
            >
              Clear all
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 sm:mt-4 space-y-3 sm:space-y-4">
        {conversionLog.map((item) => (
          <LogListItem
            key={item.id}
            from={item.from}
            to={item.to}
            sendAmount={`${item.sendAmount} ${item.from}`}
            receiveAmount={`${item.receiveAmount} ${item.to}`}
            timestamp={item.timestamp}
            handleDeleteLogEntry={() => handleDeleteLogEntry(item.id)}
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
  handleDeleteLogEntry,
  formatTime,
}) {
  return (
    <div className="flex items-center justify-between p-3 bg-neutral-700/80 border border-neutral-600/50 rounded-lg">
      <div className="flex flex-col md:flex-row md:items-center md:gap-10">
        <p className="text-neutral-500 text-xs">{formatTime(timestamp)}</p>
        <p className="font-bold text-neutral-300 flex gap-2 text-sm">
          {from}
          <img src="/icon-arrow-right.svg" alt="Right arrow" />
          {to}
        </p>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex flex-col md:flex-row items-end md:space-x-5">
          <span className="text-neutral-300 text-base">
            {Number(sendAmount.split(" ")[0])}
          </span>
          <span className="text-accent-500 text-base">
            {Number(receiveAmount.split(" ")[0]).toFixed(2)}
          </span>
        </div>
        <button
          type="button"
          onClick={handleDeleteLogEntry}
          className="border border-neutral-700 rounded-md p-2 cursor-pointer hover:bg-red-500 focus-visible:outline-none focus-visible:border-accent-500"
        >
          <img src="/icon-delete.svg" alt="Delete" />
        </button>
      </div>
    </div>
  );
}
