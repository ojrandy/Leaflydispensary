import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { formatMoney } from "@/lib/money";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false } };

export default async function OrderPage({ params }: PageProps<"/order/[number]">) {
  const { number } = await params;
  const id = (await cookies()).get("last_order")?.value;
  if (!id) notFound();

  const order = await db.order.findFirst({ where: { id, number }, include: { items: true } });
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="font-heading text-3xl">Thank you, {order.customerName}</h1>
      <p>
        We received order <strong>{order.number}</strong>. We will contact you on {order.phone} to
        confirm it.
      </p>
      <div className="space-y-2 rounded-xl border bg-card p-4">
        {order.items.map((item) => (
          <p key={item.id} className="flex justify-between gap-3">
            <span>{item.quantity} × {item.name}</span>
            <span>{formatMoney(item.unitPrice * item.quantity)}</span>
          </p>
        ))}
        {order.discount > 0 && (
          <p className="flex justify-between gap-3 font-medium text-leaf">
            <span>{order.discountLabel}</span>
            <span>-{formatMoney(order.discount)}</span>
          </p>
        )}
        <p className="flex justify-between border-t pt-2">
          <span>Delivery</span>
          <span>{formatMoney(order.deliveryFee)}</span>
        </p>
        <p className="flex justify-between font-semibold">
          <span>Total, paid on {order.fulfilment === "DELIVERY" ? "delivery" : "pickup"}</span>
          <span>{formatMoney(order.total)}</span>
        </p>
      </div>
      <Link href="/shop" className="underline">Continue shopping</Link>
    </div>
  );
}
