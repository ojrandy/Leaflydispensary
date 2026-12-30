"use client";

import { useState } from "react";
import { OPEN_CART } from "@/components/store/cart-drawer";
import { QuantityStepper } from "@/components/store/quantity-stepper";
import { updateCart } from "@/components/store/use-cart";
import { Button } from "@/components/ui/button";
import { addItem } from "@/lib/cart";

export function AddToCart({
  productId,
  name,
  price,
  max,
}: {
  productId: string;
  name: string;
  /** Already formatted, for the bar on phones. */
  price: string;
  max: number;
}) {
  const [quantity, setQuantity] = useState(1);

  function add() {
    updateCart((items) => addItem(items, productId, quantity));
    window.dispatchEvent(new Event(OPEN_CART));
  }

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <QuantityStepper label={name} value={quantity} max={max} onChange={setQuantity} />
        <Button className="h-11 flex-1 px-8 sm:flex-none" onClick={add}>
          Add to cart
        </Button>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-card p-3 shadow-raised md:hidden">
        <p className="min-w-0 flex-1">
          <span className="block truncate text-sm text-muted-foreground">{name}</span>
          <span className="font-semibold">{price}</span>
        </p>
        <Button className="h-11 px-6" onClick={add}>
          Add to cart
        </Button>
      </div>
    </>
  );
}
