import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/action-form";
import { cardClass, inputClass } from "@/components/admin/styles";
import { Button } from "@/components/ui/button";
import { nextStatuses, orderLabel } from "@/lib/admin";
import { formatMoney } from "@/lib/money";
import { updateOrderStatus } from "@/server/admin";
import { sendPaymentDetails } from "@/server/payment-details";
import { getOrder } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Order" };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const order = await getOrder((await params).id);
  if (!order) notFound();

  return (
    <div className="max-w-2xl space-y-4">
      <PageHeader title={`Order ${order.number}`} />
      <p>
        <strong>{orderLabel(order)}</strong> · {order.createdAt.toLocaleString("en-GB")}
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

      {order.paymentName && (
        <div className={cardClass}>
          <p className="font-medium">Payment: {order.paymentName}</p>
          <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground">{order.paymentDetails}</p>
          {order.status === "NEW" && !order.proofPath && (!order.paymentDetails || order.paymentName === "Other") && (
            <ActionForm action={sendPaymentDetails} submitLabel="Send to customer" className="mt-2 space-y-2">
              <input type="hidden" name="id" value={order.id} />
              <label className="block">
                Payment details for this customer (their preferred method is in the note above)
                <textarea name="details" rows={3} required defaultValue={order.paymentDetails ?? ""} className={inputClass} />
              </label>
            </ActionForm>
          )}
          {order.proofPath ? (
            <>
              <p className="mt-2">Reference: <strong>{order.proofReference}</strong></p>
              <p className="text-sm">Uploaded {order.proofAt?.toLocaleString("en-GB")}</p>
              <a href={`/admin/orders/${order.id}/proof`} target="_blank" className="mt-2 block">
                {/* eslint-disable-next-line @next/next/no-img-element -- private image behind the admin session */}
                <img src={`/admin/orders/${order.id}/proof`} alt="Payment screenshot" className="max-h-96 rounded-lg border" />
              </a>
              <p className="mt-2 text-sm">Check the money has arrived in your account before accepting. Screenshots can be faked.</p>
            </>
          ) : (
            <p className="mt-2">Waiting for the customer to upload proof. The order cannot be accepted yet.</p>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {nextStatuses[order.status]
          .filter((status) => status !== "CONFIRMED" || !order.paymentName || order.proofPath)
          .map((status) => (
          <form key={status} action={updateOrderStatus}>
            <input type="hidden" name="id" value={order.id} />
            <input type="hidden" name="status" value={status} />
            <Button type="submit" variant={status === "CANCELLED" ? "destructive" : "default"} className="h-11 px-4">
              {status === "CANCELLED"
                ? "Cancel order"
                : status === "CONFIRMED"
                  ? "Accept order"
                  : `Mark ${orderLabel({ ...order, status }).toLowerCase()}`}
            </Button>
          </form>
        ))}
      </div>
    </div>
  );
}
