"use client";

import { Plus } from "lucide-react";
import { OPEN_CART } from "@/components/store/cart-drawer";
import { updateCart } from "@/components/store/use-cart";
import { addItem } from "@/lib/cart";

export function QuickAdd({ productId, name }: { productId: string; name: string }) {
  return (
    <button
      type="button"
      aria-label={`Add ${name} to cart`}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors duration-150 hover:bg-accent hover:text-accent-foreground active:scale-95"
      onClick={() => {
        updateCart((items) => addItem(items, productId));
        window.dispatchEvent(new Event(OPEN_CART));
      }}
    >
      <Plus className="size-5" aria-hidden />
    </button>
  );
}
