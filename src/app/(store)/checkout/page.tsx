import type { Metadata } from "next";
import { connection } from "next/server";
import { CheckoutForm } from "@/components/store/checkout-form";
import { store } from "@/config/store";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  await connection(); // the admin's payment toggles must show at once
  const methods = await db.paymentMethod.findMany({
    where: { enabled: true },
    orderBy: { position: "asc" },
    select: { id: true, name: true, details: true, logo: true },
  });

  return (
    <div className="space-y-5">
      <h1 className="font-heading text-3xl">Checkout</h1>
      <CheckoutForm deliveryFee={store.deliveryFee} methods={methods} />
    </div>
  );
}
