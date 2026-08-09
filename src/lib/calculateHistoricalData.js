//! src/lib/calculateHistoricalData.js

export const calculateHistoryStats = (historyData) => {
  const sortedHistoryData = [...historyData].sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );

  if (!sortedHistoryData.length) {
    return {
      open: 0,
      last: 0,
      change: 0,
      percentageChange: 0,
      sortedData: [],
    };
  }

  const open = sortedHistoryData[0].rate;
  const last = sortedHistoryData[sortedHistoryData.length - 1].rate;
  const change = last - open;
  const percentageChange = (change / open) * 100;

  return {
    open,
    last,
    change,
    percentageChange,
    sortedData: sortedHistoryData,
  };
};
