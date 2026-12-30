"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { Drawer } from "@/components/store/drawer";
import { CartLines } from "@/components/store/cart-view";
import { useCart } from "@/components/store/use-cart";

export const OPEN_CART = "cart-open";

export function CartDrawer() {
  const { items } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Drawer
      title="Your cart"
      side="right"
      openEvent={OPEN_CART}
      triggerLabel={`Cart, ${count} items`}
      triggerClassName="relative grid size-11 place-items-center rounded-lg hover:text-accent"
      trigger={
        <>
          <ShoppingCart className="size-6" aria-hidden />
          {count > 0 && (
            <span className="absolute top-0.5 right-0 rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">
              {count}
            </span>
          )}
        </>
      }
    >
      <CartLines compact />
      {count > 0 && (
        <Link href="/cart" className="mt-3 block text-center text-sm underline">
          View full cart
        </Link>
      )}
    </Drawer>
  );
}
