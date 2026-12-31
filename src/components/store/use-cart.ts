"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { lineKey, parseCart, type CartItem } from "@/lib/cart";
import { getCartProducts } from "@/server/checkout";

const KEY = "cart";
const EVENT = "cart-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function updateCart(change: (items: CartItem[]) => CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(change(parseCart(localStorage.getItem(KEY)))));
  window.dispatchEvent(new Event(EVENT));
}

/** `ready` is false during server rendering, before storage can be read. */
export function useCart() {
  const raw = useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => localStorage.getItem(KEY),
    () => undefined,
  );
  const items = useMemo(() => parseCart(raw ?? null), [raw]);
  return { items, ready: raw !== undefined };
}

type Line = Awaited<ReturnType<typeof getCartProducts>>[number];

/** Cart lines joined with current prices and stock from the server. */
export function useCartLines() {
  const { items, ready } = useCart();
  const keys = items.map(lineKey).join(",");
  const [loaded, setLoaded] = useState<{ keys: string; found: Line[] }>();

  useEffect(() => {
    if (!keys) return;
    let active = true;
    getCartProducts(items.map(({ productId, variantId }) => ({ productId, variantId }))).then((found) => {
      if (active) setLoaded({ keys, found });
    });
    return () => {
      active = false;
    };
    // `keys` stands for `items`; quantities do not change what the server returns.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keys]);

  const lines = items.flatMap((item) => {
    const found = loaded?.found.find((l) => l.key === lineKey(item));
    return found ? [{ ...found, quantity: item.quantity }] : [];
  });
  const loading = !ready || (keys !== "" && loaded?.keys !== keys);
  const unavailable = loading
    ? []
    : items.filter((i) => !lines.some((l) => l.key === lineKey(i))).map(lineKey);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  return { lines, loading, unavailable, subtotal };
}
