"use client";

import Link from "next/link";
import { updateCart, useCartLines } from "@/components/store/use-cart";
import { buttonVariants } from "@/components/ui/button";
import { removeItem, setQuantity } from "@/lib/cart";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/utils";

export function CartView() {
  const { lines, loading, unavailable, subtotal } = useCartLines();

  if (loading && lines.length === 0) return <p>Loading your cart…</p>;

  if (lines.length === 0 && unavailable.length === 0) {
    return (
      <p>
        Your cart is empty. <Link href="/shop" className="underline">Browse products</Link>
      </p>
    );
  }

  const blocked = unavailable.length > 0 || lines.some((l) => l.quantity > l.available);

  return (
    <div className="space-y-4">
      {unavailable.length > 0 && (
        <div role="alert" className="rounded-lg border border-destructive p-3 text-sm">
          Some items are no longer available.{" "}
          <button
            type="button"
            className="underline"
            onClick={() => updateCart((items) => items.filter((i) => !unavailable.includes(i.productId)))}
          >
            Remove them
          </button>
        </div>
      )}

      <ul className="divide-y rounded-xl border bg-card">
        {lines.map((line) => (
          <li key={line.id} className="flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-40 flex-1">
              <Link href={`/product/${line.slug}`} className="font-medium hover:underline">
                {line.name}
              </Link>
              <p className="text-sm text-muted-foreground">{formatMoney(line.price)} each</p>
              {line.quantity > line.available && (
                <p className="text-sm text-destructive">
                  {line.available === 0 ? "Out of stock" : `Only ${line.available} available`}
                </p>
              )}
            </div>
            <label className="text-sm">
              <span className="sr-only">Quantity of {line.name}</span>
              <select
                value={line.quantity}
                onChange={(e) => updateCart((items) => setQuantity(items, line.id, Number(e.target.value)))}
                className="h-10 rounded-lg border bg-card px-2"
              >
                {Array.from({ length: Math.max(line.available, line.quantity) }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <p className="w-24 text-right font-semibold">{formatMoney(line.price * line.quantity)}</p>
            <button
              type="button"
              className="text-sm underline"
              onClick={() => updateCart((items) => removeItem(items, line.id))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p className="flex justify-between text-lg font-semibold">
        <span>Subtotal</span>
        <span>{formatMoney(subtotal)}</span>
      </p>

      {blocked ? (
        <p className="text-sm">Update the items above to continue.</p>
      ) : (
        <Link href="/checkout" className={cn(buttonVariants(), "h-11 w-full")}>
          Checkout
        </Link>
      )}
    </div>
  );
}
