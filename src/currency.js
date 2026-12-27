// Units per euro, ECB reference rates, 24 Dec 2026. Store prices in USD.
export const rates = {
  PHP: 68.56,
  USD: 1.0695,
  EUR: 1,
  JPY: 173.21,
  GBP: 0.83718,
  AUD: 1.6412,
  CAD: 1.5362,
  SGD: 1.3894,
  HKD: 8.3825,
  CNY: 7.1433,
  INR: 99.3505,
  MYR: 4.4481,
  THB: 36.267,
  IDR: 19709.66,
  KRW: 1427.52,
  NZD: 1.9855,
  CZK: 24.493,
  DKK: 7.4748,
  HUF: 365.58,
  PLN: 4.4243,
  RON: 5.3489,
  SEK: 11.238,
  CHF: 0.9249,
  ISK: 135.8,
  NOK: 10.664,
  TRY: 55.1905,
  BRL: 6.0418,
  ILS: 3.5323,
  MXN: 21.322,
  ZAR: 18.9841,
};
export function currencyFor(code) {
  const rate = rates[code] / rates.USD;
  const formatter = new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: code,
    minimumFractionDigits: 0,
  });
  const decimals = formatter.resolvedOptions().maximumFractionDigits;
  const local = (n) => Number((n * rate).toFixed(decimals));
  return {
    local,
    usd: (n) => n / rate,
    money: (n) => formatter.format(local(n)),
    rate,
    decimals,
  };
}
