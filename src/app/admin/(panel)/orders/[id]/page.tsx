import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cardClass } from "@/components/admin/styles";
import { Button } from "@/components/ui/button";
import { nextStatuses, statusLabels } from "@/lib/admin";
import { formatMoney } from "@/lib/money";
import { updateOrderStatus } from "@/server/admin";
import { getOrder } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Order" };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const order = await getOrder((await params).id);
  if (!order) notFound();

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="font-heading text-2xl">Order {order.number}</h1>
      <p>
        <strong>{statusLabels[order.status]}</strong> · {order.createdAt.toLocaleString("en-GB")}
      </p>
      {order.emailError && (
        <p role="alert" className="text-sm text-destructive">Email failed: {order.emailError}</p>
      )}

      <div className={cardClass}>
        <p className="font-medium">{order.customerName}</p>
        <p><a href={`tel:${order.phone}`} className="underline">{order.phone}</a></p>
        <p><a href={`mailto:${order.email}`} className="underline">{order.email}</a></p>
        <p className="mt-2">{order.fulfilment === "DELIVERY" ? `Delivery: ${order.address}` : "Pickup"}</p>
        {order.note && <p className="mt-2 whitespace-pre-wrap">Note: {order.note}</p>}
      </div>

      <div className={cardClass}>
        {order.items.map((item) => (
          <p key={item.id} className="flex justify-between gap-3">
            <span>{item.quantity} × {item.name}</span>
            <span>{formatMoney(item.unitPrice * item.quantity)}</span>
          </p>
        ))}
        {order.discount > 0 && (
          <p className="flex justify-between gap-3"><span>{order.discountLabel}</span><span>-{formatMoney(order.discount)}</span></p>
        )}
        <p className="flex justify-between border-t pt-2"><span>Delivery</span><span>{formatMoney(order.deliveryFee)}</span></p>
        <p className="flex justify-between font-semibold"><span>Total</span><span>{formatMoney(order.total)}</span></p>
      </div>

      <div className="flex flex-wrap gap-2">
        {nextStatuses[order.status].map((status) => (
          <form key={status} action={updateOrderStatus}>
            <input type="hidden" name="id" value={order.id} />
            <input type="hidden" name="status" value={status} />
            <Button type="submit" variant={status === "CANCELLED" ? "destructive" : "default"} className="h-11 px-4">
              {status === "CANCELLED" ? "Cancel order" : `Mark ${statusLabels[status].toLowerCase()}`}
            </Button>
          </form>
        ))}
      </div>
    </div>
  );
}
