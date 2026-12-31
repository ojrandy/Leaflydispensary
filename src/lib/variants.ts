import { parsePrice, priceToInput } from "./admin";

export type Size = { label: string; price: number; stock: number };

export const MAX_SIZES = 12;

/**
 * Reads sizes written as "label | price | stock", one per line or separated by
 * semicolons or "||". Returns an error message instead of guessing.
 */
export function parseSizes(
  text: string,
  currency: string,
  defaultStock = 0,
): { ok: true; sizes: Size[] } | { ok: false; message: string } {
  const entries = text
    .split(/\r?\n|;|\|\|/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (entries.length > MAX_SIZES) return { ok: false, message: `Use at most ${MAX_SIZES} sizes` };

  const sizes: Size[] = [];
  for (const entry of entries) {
    const [label = "", priceText = "", stockText = ""] = entry.split(/[|=]/).map((part) => part.trim());
    if (label.length < 1 || label.length > 40) return { ok: false, message: `"${entry.slice(0, 40)}": the size name must be 1 to 40 characters` };
    const price = parsePrice(priceText, currency);
    if (price === null || price <= 0) return { ok: false, message: `"${label}": enter a price such as 12.50` };
    if (stockText !== "" && !/^\d{1,6}$/.test(stockText)) return { ok: false, message: `"${label}": stock must be a whole number` };
    if (sizes.some((s) => s.label.toLowerCase() === label.toLowerCase())) return { ok: false, message: `"${label}" appears twice` };
    sizes.push({ label, price, stock: stockText === "" ? defaultStock : Number(stockText) });
  }
  return { ok: true, sizes };
}

export const sizesToText = (sizes: Size[], currency: string) =>
  sizes.map((s) => `${s.label} | ${priceToInput(s.price, currency)} | ${s.stock}`).join("\n");

/** The product-level price and stock that listings use when a product has sizes. */
export const summarise = (sizes: Size[]) => ({
  price: Math.min(...sizes.map((s) => s.price)),
  stock: sizes.reduce((sum, s) => sum + s.stock, 0),
});
