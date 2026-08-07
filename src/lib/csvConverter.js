//! src/lib/csvConverter.js

import { formatAmount, formatCSVTime, formatRate } from "./format";

function escapeCsvValue(value) {
  if (value === null || value === undefined) {
    return "";
  }

  const str = String(value);

  // If value contains comma, quote, newline, or carriage return, wrap it in quotes
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }

  return str;
}

/**
 * Converts conversion logs into a CSV string.
 */
export function convertLogsToCsv(logs = []) {
  const headers = [
    "From",
    "To",
    "Send Amount",
    "Receive Amount",
    "Rate",
    "Timestamp",
  ];

  const rows = logs.map((entry) => {
    const row = [
      entry.from,
      entry.to,
      entry.sendAmount,
      formatAmount(Number(entry.receiveAmount)),
      formatRate(Number(entry.rate)),
      formatCSVTime(entry.timestamp),
    ];

    return row.map(escapeCsvValue).join(",");
  });

  return [headers.map(escapeCsvValue).join(","), ...rows].join("\n");
}

/**
 * Creates a downloadable CSV file from logs.
 */
export function downloadLogsAsCsv(
  logs = [],
  filename = `conversion-logs-${new Date().toISOString().slice(0, 10)}.csv`,
) {
  if (!logs.length) {
    return;
  }

  const csv = convertLogsToCsv(logs);

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
