export const MAX_QUANTITY = 20;
export const MAX_LINES = 50;

/** `variantId` is set when the product is sold in sizes. */
export type CartItem = { productId: string; variantId?: string; quantity: number };

const clamp = (quantity: number) => Math.min(Math.max(Math.trunc(quantity), 1), MAX_QUANTITY);

/** One cart line per product and size. */
export const lineKey = (item: { productId: string; variantId?: string }) =>
  item.variantId ? `${item.productId}:${item.variantId}` : item.productId;

/** Reads the stored cart, dropping anything malformed. */
export function parseCart(raw: string | null): CartItem[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return [];
    return data
      .filter((i): i is CartItem => typeof i?.productId === "string" && Number.isFinite(i?.quantity))
      .slice(0, MAX_LINES)
      .map((i) => ({
        productId: i.productId,
        ...(typeof i.variantId === "string" && { variantId: i.variantId }),
        quantity: clamp(i.quantity),
      }));
  } catch {
    return [];
  }
}

export function addItem(items: CartItem[], productId: string, quantity = 1, variantId?: string): CartItem[] {
  const item = { productId, ...(variantId && { variantId }) };
  const existing = items.find((i) => lineKey(i) === lineKey(item));
  if (!existing) return [...items, { ...item, quantity: clamp(quantity) }].slice(0, MAX_LINES);
  return setQuantity(items, lineKey(item), existing.quantity + quantity);
}

export function setQuantity(items: CartItem[], key: string, quantity: number): CartItem[] {
  return items.map((i) => (lineKey(i) === key ? { ...i, quantity: clamp(quantity) } : i));
}

export function removeItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((i) => lineKey(i) !== key);
}
