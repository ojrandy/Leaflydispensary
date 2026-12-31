"use client";

import { useState } from "react";
import { OPEN_CART } from "@/components/store/cart-drawer";
import { QuantityStepper } from "@/components/store/quantity-stepper";
import { updateCart } from "@/components/store/use-cart";
import { Button } from "@/components/ui/button";
import { addItem, MAX_QUANTITY } from "@/lib/cart";
import { formatMoney } from "@/lib/money";

const LOW_STOCK = 5;

type Size = { id: string; label: string; price: number; stock: number };

/** Price, stock, size choice and the add to cart controls for one product. */
export function Purchase({
  productId,
  name,
  price,
  salePrice,
  stock,
  sizes,
}: {
  productId: string;
  name: string;
  price: number;
  salePrice: number | null;
  stock: number;
  sizes: Size[];
}) {
  const [quantity, setQuantity] = useState(1);
  const [sizeId, setSizeId] = useState(() => (sizes.find((s) => s.stock > 0) ?? sizes[0])?.id);

  const size = sizes.find((s) => s.id === sizeId);
  const hasSizes = sizes.length > 0;
  const now = size ? size.price : salePrice != null && salePrice < price ? salePrice : price;
  const was = !hasSizes && now < price ? price : null;
  const available = size ? size.stock : stock;
  const shown = formatMoney(now);
  const label = size ? `${name}, ${size.label}` : name;

  function add() {
    updateCart((items) => addItem(items, productId, quantity, size?.id));
    window.dispatchEvent(new Event(OPEN_CART));
  }

  return (
    <>
      <p className="mt-4 text-3xl font-semibold text-primary">
        {shown}
        {was && (
          <s className="ml-3 text-lg font-normal text-muted-foreground">
            <span className="sr-only">Was </span>
            {formatMoney(was)}
          </s>
        )}
      </p>
      <p className={`mt-1 text-sm ${available > 0 ? "text-muted-foreground" : "text-destructive"}`}>
        {available <= 0 ? "Out of stock" : available <= LOW_STOCK ? `Only ${available} left` : "In stock"}
      </p>

      {hasSizes && (
        <fieldset className="mt-5">
          <legend className="text-sm font-medium">Size</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {sizes.map((option) => (
              <label
                key={option.id}
                className="relative flex min-h-11 cursor-pointer flex-col justify-center rounded-xl border bg-card px-4 py-1.5 text-sm has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:ring-2 has-focus-visible:ring-ring"
              >
                <input
                  type="radio"
                  name="size"
                  className="sr-only"
                  value={option.id}
                  checked={option.id === sizeId}
                  disabled={option.stock <= 0}
                  onChange={() => {
                    setSizeId(option.id);
                    setQuantity(1);
                  }}
                />
                <span className="font-semibold">{option.label}</span>
                <span className="text-xs opacity-80">{option.stock <= 0 ? "Sold out" : formatMoney(option.price)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {available > 0 && (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper label={label} value={quantity} max={Math.min(available, MAX_QUANTITY)} onChange={setQuantity} />
            <Button className="h-11 flex-1 px-8 sm:flex-none" onClick={add}>
              Add to cart
            </Button>
          </div>
          <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-card p-3 shadow-raised md:hidden">
            <p className="min-w-0 flex-1">
              <span className="block truncate text-sm text-muted-foreground">{label}</span>
              <span className="font-semibold">{shown}</span>
            </p>
            <Button className="h-11 px-6" onClick={add}>
              Add to cart
            </Button>
          </div>
        </>
      )}
    </>
  );
}
