import { store } from "../config/store";

/** Formats an amount held in the currency's smallest unit (cents, or francs for XAF). */
export function formatMoney(
  amount: number,
  currency: string = store.currency,
  locale: string = store.locale,
): string {
  const format = new Intl.NumberFormat(locale, { style: "currency", currency });
  const digits = format.resolvedOptions().maximumFractionDigits ?? 2;
  return format.format(amount / 10 ** digits);
}
