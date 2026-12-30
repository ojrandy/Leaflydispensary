import type { Metadata } from "next";
import { CartView } from "@/components/store/cart-view";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="font-heading text-3xl">Cart</h1>
      <CartView />
    </div>
  );
}
