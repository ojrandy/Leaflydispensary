import type { Metadata } from "next";
import { CheckoutForm } from "@/components/store/checkout-form";
import { store } from "@/config/store";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="space-y-5">
      <h1 className="font-heading text-3xl">Checkout</h1>
      <CheckoutForm deliveryFee={store.deliveryFee} />
    </div>
  );
}
