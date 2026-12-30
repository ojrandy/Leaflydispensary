"use client";

import Link from "next/link";
import { useState } from "react";
import { updateCart } from "@/components/store/use-cart";
import { Button } from "@/components/ui/button";
import { addItem } from "@/lib/cart";

export function AddToCart({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false);

  return (
    <div className="mt-6">
      <Button
        className="h-11 w-full px-8 sm:w-auto"
        onClick={() => {
          updateCart((items) => addItem(items, productId));
          setAdded(true);
        }}
      >
        Add to cart
      </Button>
      <p role="status" className="mt-2 text-sm">
        {added && (
          <>
            Added. <Link href="/cart" className="underline">View cart</Link>
          </>
        )}
      </p>
    </div>
  );
}
