import { store } from "../config/store";
import { formatMoney } from "./money";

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

/** What to tell a customer whose items come to less than the minimum after the discount, else null. */
export function minimumOrderMessage(subtotal: number, discount: Discount | null) {
  const total = subtotal - (discount?.amount ?? 0);
  if (total >= store.minimumOrder) return null;
  const after = discount ? " after your discount" : "";
  // Items added now are discounted too, so the amount to add is larger than the gap.
  const add = Math.ceil((store.minimumOrder - total) / (1 - (discount?.percent ?? 0) / 100));
  return `The minimum order is ${formatMoney(store.minimumOrder)}${after}. Yours is ${formatMoney(total)}, so add ${formatMoney(add)} more in items${discount ? " (price before discount)" : ""} to your cart.`;
}
