//! src/lib/format.js

import {
  differenceInSeconds,
  differenceInMinutes,
  differenceInHours,
  isToday,
  isThisYear,
  isValid,
  format,
} from "date-fns";

import { formatInTimeZone } from "date-fns-tz";

const LOCALE = "en-US";

const AMOUNT_FMT = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const RATE_FMT_2 = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const RATE_FMT_4 = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});
// Preserves whatever precision the user typed while grouping thousands.
const EDITABLE_AMOUNT_FMT = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 20,
});

/** Format a monetary amount with thousands separators and 2 decimals. */
export function formatAmount(value) {
  if (!Number.isFinite(value)) return "—";
  return AMOUNT_FMT.format(value);
}

/** Display formatting for the amount input: grouped thousands, but keeping
 *  the decimals the user typed (e.g. "1,000" / "1,000.5"). */
export function formatEditableAmount(value) {
  if (!Number.isFinite(value)) return "";
  return EDITABLE_AMOUNT_FMT.format(value);
}

/** Format an exchange rate. Rates can be tiny (JPY) or large, so we adapt. */
export function formatRate(rate) {
  if (!Number.isFinite(rate)) return "—";
  return rate >= 100 ? RATE_FMT_2.format(rate) : RATE_FMT_4.format(rate);
}

/** Signed percentage, e.g. +1.24% / -0.80%. */
export function formatPercent(pct) {
  if (!Number.isFinite(pct)) return "—";
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(2)}%`;
}

/** Parse a possibly-formatted user amount string into a number. */
export function parseAmount(input) {
  const cleaned = input.replace(/,/g, "").trim();
  if (cleaned === "") return NaN;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : NaN;
}

export function formatCSVTime(timestamp) {
  const date = new Date(timestamp);
  return format(date, "MM/dd/yyyy, h:mm:ss");
}

export function formatTime(timestamp) {
  const date = new Date(timestamp);

  if (!isValid(date)) return "";

  const now = new Date();
  const seconds = differenceInSeconds(now, date);

  if (seconds < 0) {
    return isThisYear(date)
      ? format(date, "d MMM")
      : format(date, "d MMM yyyy");
  }

  if (seconds <= 1) return "1 S";

  if (seconds < 60 && seconds > 1) {
    return `${seconds} S`;
  }

  if (isToday(date)) {
    const minutes = differenceInMinutes(now, date);

    if (minutes < 60) {
      return `${minutes} M`;
    }

    const hours = differenceInHours(now, date);
    return `${hours} H`;
  }

  if (isThisYear(date)) {
    return format(date, "d MMM");
  }

  // different year
  return format(date, "d MMM yyyy");
}

export function formatDateTick(iso) {
  return format(new Date(iso), "MMM d");
}

export function formatTooltipDate(iso) {
  return format(new Date(iso), "EEE, MMM d, yyyy");
}

export function formatHeaderTimestamp(iso) {
  if (!iso) return '—';
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return formatInTimeZone(new Date(iso), tz, "MMM d zzz").toUpperCase();
}
