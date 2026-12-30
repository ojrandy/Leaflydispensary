export const MAX_QUANTITY = 20;
export const MAX_LINES = 50;

export type CartItem = { productId: string; quantity: number };

const clamp = (quantity: number) => Math.min(Math.max(Math.trunc(quantity), 1), MAX_QUANTITY);

/** Reads the stored cart, dropping anything malformed. */
export function parseCart(raw: string | null): CartItem[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return [];
    return data
      .filter((i): i is CartItem => typeof i?.productId === "string" && Number.isFinite(i?.quantity))
      .slice(0, MAX_LINES)
      .map((i) => ({ productId: i.productId, quantity: clamp(i.quantity) }));
  } catch {
    return [];
  }
}

export function addItem(items: CartItem[], productId: string, quantity = 1): CartItem[] {
  const existing = items.find((i) => i.productId === productId);
  if (!existing) return [...items, { productId, quantity: clamp(quantity) }].slice(0, MAX_LINES);
  return setQuantity(items, productId, existing.quantity + quantity);
}

export function setQuantity(items: CartItem[], productId: string, quantity: number): CartItem[] {
  return items.map((i) => (i.productId === productId ? { productId, quantity: clamp(quantity) } : i));
}

export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((i) => i.productId !== productId);
}
