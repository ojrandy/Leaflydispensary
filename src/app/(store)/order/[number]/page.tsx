import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProofForm } from "@/components/store/proof-form";
import { orderLabel } from "@/lib/admin";
import { formatMoney } from "@/lib/money";
import { findCustomerOrder } from "@/server/order-access";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false } };

export default async function OrderPage({ params, searchParams }: PageProps<"/order/[number]">) {
  const { number } = await params;
  const { key } = await searchParams;
  const order = await findCustomerOrder(number, typeof key === "string" ? key : undefined);
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="font-heading text-3xl">Thank you, {order.customerName}</h1>
      <p>
        We received order <strong>{order.number}</strong>. Status: <strong>{orderLabel(order)}</strong>.
        {!order.paymentName && ` We will contact you on ${order.phone} to confirm it.`}
      </p>
      {order.paymentName && order.status === "NEW" && !order.paymentDetails && (
        <p className="rounded-xl border-2 border-primary bg-card p-4">
          We will email the payment details for your method to {order.email}. They will also appear on this
          page, where you can then upload your proof of payment.
        </p>
      )}
      {order.paymentName && order.status === "NEW" && order.paymentDetails && (
        <section aria-labelledby="pay" className="space-y-3 rounded-xl border-2 border-primary bg-card p-4">
          <h2 id="pay" className="font-heading text-xl">
            Pay {formatMoney(order.total)}{order.paymentName !== "Other" && ` with ${order.paymentName}`}
          </h2>
          <p className="whitespace-pre-wrap break-words rounded-lg bg-muted p-3">{order.paymentDetails}</p>
          <p className="text-sm">
            Use <strong>{order.number}</strong> as the payment note if you can. We accept your order after we
            check your proof of payment.
          </p>
          <ProofForm number={order.number} accessKey={order.accessKey ?? ""} sent={Boolean(order.proofPath)} />
        </section>
      )}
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
          <span>
            Total, {order.paymentName ? `by ${order.paymentName}` : `paid on ${order.fulfilment === "DELIVERY" ? "delivery" : "pickup"}`}
          </span>
          <span>{formatMoney(order.total)}</span>
        </p>
      </div>
      <Link href="/shop" className="underline">Continue shopping</Link>
    </div>
  );
}
