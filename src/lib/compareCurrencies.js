//! src/lib/compareCurrencies

export const POPULAR_CURRENCIES = [
  "GBP",
  "JPY",
  "CHF",
  "CAD",
  "AUD",
  "INR",
  "EUR",
  "USD",
  "CNY",
  "BDT"
];

export function getCompareCurrencies(fromCurrency) {
  return POPULAR_CURRENCIES.filter((code) => code !== fromCurrency);
}
