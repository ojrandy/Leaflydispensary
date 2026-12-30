"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { parseCart, type CartItem } from "@/lib/cart";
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

type Product = Awaited<ReturnType<typeof getCartProducts>>[number];

/** Cart lines joined with current prices and stock from the server. */
export function useCartLines() {
  const { items, ready } = useCart();
  const ids = items.map((i) => i.productId).join(",");
  const [loaded, setLoaded] = useState<{ ids: string; products: Product[] }>();

  useEffect(() => {
    if (!ids) return;
    let active = true;
    getCartProducts(ids.split(",")).then((products) => {
      if (active) setLoaded({ ids, products });
    });
    return () => {
      active = false;
    };
  }, [ids]);

  const lines = items.flatMap((item) => {
    const product = loaded?.products.find((p) => p.id === item.productId);
    return product ? [{ ...product, quantity: item.quantity }] : [];
  });
  const loading = !ready || (ids !== "" && loaded?.ids !== ids);
  const unavailable = loading
    ? []
    : items.filter((i) => !lines.some((l) => l.id === i.productId)).map((i) => i.productId);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);

  return { lines, loading, unavailable, subtotal };
}
