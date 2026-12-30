"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/store/use-cart";

export function CartLink() {
  const { items } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative p-1 hover:text-accent">
      <ShoppingCart className="size-6" aria-hidden />
      {count > 0 && (
        <span className="absolute -top-1 -right-2 rounded-full bg-accent px-1.5 text-xs font-semibold text-accent-foreground">
          {count}
        </span>
      )}
    </Link>
  );
}
