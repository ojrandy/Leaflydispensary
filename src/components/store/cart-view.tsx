"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { ProductPhoto } from "@/components/store/product-photo";
import { QuantityStepper } from "@/components/store/quantity-stepper";
import { updateCart, useCartLines } from "@/components/store/use-cart";
import { buttonVariants } from "@/components/ui/button";
import { lineKey, removeItem, setQuantity } from "@/lib/cart";
import { bestDiscount, minimumOrderMessage } from "@/lib/discounts";
import { formatMoney } from "@/lib/money";
import { cn } from "@/lib/utils";

/** The cart contents, used by both the cart page and the cart drawer. */
export function CartLines({ compact = false }: { compact?: boolean }) {
  const { lines, loading, unavailable, subtotal } = useCartLines();

  const short = minimumOrderMessage(subtotal, bestDiscount({ subtotal }));

  if (loading && lines.length === 0) return <p role="status">Loading your cart…</p>;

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
            onClick={() => updateCart((items) => items.filter((i) => !unavailable.includes(lineKey(i))))}
          >
            Remove them
          </button>
        </div>
      )}

      <ul className="divide-y rounded-xl border bg-card">
        {lines.map((line) => (
          <li key={line.key} className={cn("space-y-2 p-4", !compact && "sm:flex sm:items-center sm:gap-4 sm:space-y-0")}>
            <div className="flex flex-1 items-center gap-3">
              <div className="w-16 shrink-0">
                <ProductPhoto image={line.image} />
              </div>
              <div>
              <Link href={`/product/${line.slug}`} className="font-medium hover:underline">
                {line.name}
              </Link>
              {line.variantLabel && <p className="text-sm text-muted-foreground">Size: {line.variantLabel}</p>}
              <p className="text-sm text-muted-foreground">{formatMoney(line.price)} each</p>
              {line.quantity > line.available && (
                <p className="text-sm text-destructive">
                  {line.available === 0 ? "Out of stock" : `Only ${line.available} available`}
                </p>
              )}
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <QuantityStepper
                label={line.variantLabel ? `${line.name}, ${line.variantLabel}` : line.name}
                value={line.quantity}
                max={line.available}
                onChange={(value) =>
                  updateCart((items) => setQuantity(items, line.key, Math.min(value, line.available)))
                }
              />
              <p className="w-20 text-right font-semibold">{formatMoney(line.price * line.quantity)}</p>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-lg hover:bg-muted"
                aria-label={`Remove ${line.name}${line.variantLabel ? `, ${line.variantLabel}` : ""}`}
                onClick={() => updateCart((items) => removeItem(items, line.key))}
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p className="flex justify-between text-lg font-semibold">
        <span>Subtotal</span>
        <span>{formatMoney(subtotal)}</span>
      </p>

      <Savings subtotal={subtotal} />

      {blocked ? (
        <p className="text-sm">Update the items above to continue.</p>
      ) : short ? (
        <>
          <p role="status" className="rounded-lg border bg-muted p-3 text-sm">{short}</p>
          <Link href="/shop" className={cn(buttonVariants(), "h-11 w-full")}>
            Add more items
          </Link>
        </>
      ) : (
        <Link href="/checkout" className={cn(buttonVariants(), "h-11 w-full")}>
          Checkout
        </Link>
      )}
    </div>
  );
}

function Savings({ subtotal }: { subtotal: number }) {
  const discount = bestDiscount({ subtotal });
  if (!discount) return null;

  return (
    <p className="flex justify-between gap-3 text-sm font-medium text-leaf">
      <span>{discount.label} ({discount.percent}% off at checkout)</span>
      <span>-{formatMoney(discount.amount)}</span>
    </p>
  );
}
