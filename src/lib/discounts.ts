import { store } from "../config/store";

export type Discount = { label: string; percent: number; amount: number };

export const holidayActive = (now = new Date()) => now < new Date(store.offers.holiday.endsAt);

export const isValidCode = (code: string) => code.trim().toUpperCase() === store.offers.waitlist.code;

/** The single best discount on the products. Delivery is never discounted. */
export function bestDiscount({
  subtotal,
  code = "",
  pastSpend = 0,
  now = new Date(),
}: {
  subtotal: number;
  code?: string;
  pastSpend?: number;
  now?: Date;
}): Discount | null {
  const { holiday, waitlist, loyalty } = store.offers;
  const options = [
    holidayActive(now) && { label: holiday.name, percent: holiday.percent },
    pastSpend >= loyalty.minSpend && { label: "Returning customer", percent: loyalty.percent },
    isValidCode(code) && { label: `Code ${waitlist.code}`, percent: waitlist.percent },
  ].filter((option) => !!option);

  const [best] = options.sort((a, b) => b.percent - a.percent);
  if (!best || subtotal <= 0) return null;
  return { ...best, amount: Math.round((subtotal * best.percent) / 100) };
}
