"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { PaymentLogo } from "@/components/payment-logo";
import { updateCart, useCartLines } from "@/components/store/use-cart";
import { Button } from "@/components/ui/button";
import { store } from "@/config/store";
import { OTHER_PAYMENT_ID } from "@/lib/checkout";
import { bestDiscount, minimumOrderMessage } from "@/lib/discounts";
import { formatMoney } from "@/lib/money";
import { placeOrder, type OrderResult } from "@/server/checkout";

const fields = [
  { name: "customerName", label: "Full name", type: "text", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

const inputClass = "mt-1 w-full rounded-lg border bg-card px-3 py-2.5";
const sectionClass = "space-y-4 rounded-xl border bg-card p-4 sm:p-5";

type Method = { id: string; name: string; details: string; logo: string | null };

export function CheckoutForm({ deliveryFee, methods }: { deliveryFee: number; methods: Method[] }) {
  const router = useRouter();
  const { lines, loading, unavailable, subtotal } = useCartLines();
  const [fulfilment, setFulfilment] = useState<"DELIVERY" | "PICKUP">("DELIVERY");
  const [code, setCode] = useState("");
  const [methodId, setMethodId] = useState("");
  const [result, setResult] = useState<OrderResult>();
  const [pending, startTransition] = useTransition();

  if (result?.ok) return <p>Order placed. Opening your confirmation…</p>;
  if (loading && lines.length === 0) return <p>Loading your cart…</p>;
  if (lines.length === 0 || unavailable.length > 0) {
    return (
      <p>
        Your cart needs attention. <Link href="/cart" className="underline">Go to cart</Link>
      </p>
    );
  }

  const fee = fulfilment === "DELIVERY" ? deliveryFee : 0;
  // A preview only. The server works out the real discount from database prices.
  const discount = bestDiscount({ subtotal, code });
  const short = minimumOrderMessage(subtotal, discount);
  const method = methods.find((m) => m.id === methodId);
  const errors = result && !result.ok ? result.errors : undefined;

  const error = (name: string) =>
    errors?.[name] && (
      <span id={`${name}-error`} className="text-sm text-destructive">{errors[name]![0]}</span>
    );

  // Submitted by hand so typed values survive a validation error.
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    const items = lines.map((l) => ({ productId: l.productId, variantId: l.variantId, quantity: l.quantity }));

    startTransition(async () => {
      try {
        const response = await placeOrder({ ...form, items });
        setResult(response);
        if (response.ok) {
          router.push(`/order/${response.number}`);
          updateCart(() => []);
        }
      } catch {
        setResult({ ok: false, message: "Connection problem. Please try again." });
      }
    });
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 md:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <section aria-labelledby="your-details" className={sectionClass}>
          <h2 id="your-details" className="font-heading text-xl">Your details</h2>
          {fields.map((field) => (
            <label key={field.name} className="block">
              {field.label}
              <input
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                aria-invalid={Boolean(errors?.[field.name])}
                aria-describedby={errors?.[field.name] ? `${field.name}-error` : undefined}
                className={inputClass}
              />
              {error(field.name)}
            </label>
          ))}

        </section>

        <section aria-labelledby="receive" className={sectionClass}>
          <h2 id="receive" className="font-heading text-xl">Delivery or pickup</h2>
          <fieldset className="grid grid-cols-2 gap-3">
            <legend className="sr-only">How would you like it?</legend>
            {(["DELIVERY", "PICKUP"] as const).map((value) => (
              <label key={value} className="flex h-12 items-center gap-2 rounded-lg border px-3 has-checked:border-primary has-checked:bg-muted">
                <input
                  type="radio"
                  name="fulfilment"
                  value={value}
                  checked={fulfilment === value}
                  onChange={() => setFulfilment(value)}
                />
                {value === "DELIVERY" ? "Delivery" : "Pickup"}
              </label>
            ))}
          </fieldset>

          {fulfilment === "DELIVERY" && (
            <label className="block">
              Delivery address
              <textarea
                name="address"
                rows={2}
                autoComplete="street-address"
                aria-invalid={Boolean(errors?.address)}
                aria-describedby={errors?.address ? "address-error" : undefined}
                className={inputClass}
              />
              {error("address")}
            </label>
          )}

          <label className="block">
            Note (optional)
            <textarea name="note" rows={2} maxLength={500} className={inputClass} />
          </label>
        </section>

        {methods.length > 0 && (
          <section aria-labelledby="payment" className={sectionClass}>
            <h2 id="payment" className="font-heading text-xl">Payment option</h2>
            <fieldset className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <legend className="sr-only">Choose how to pay</legend>
              {methods.map((m) => (
                <label key={m.id} className="flex min-h-16 cursor-pointer items-center gap-2 rounded-lg border p-2 text-sm has-checked:border-primary has-checked:bg-muted has-focus-visible:ring-2">
                  <input
                    type="radio"
                    name="paymentMethodId"
                    value={m.id}
                    checked={methodId === m.id}
                    onChange={() => setMethodId(m.id)}
                    className="sr-only"
                  />
                  <PaymentLogo name={m.name} logo={m.logo} />
                  <span className="min-w-0 break-words font-medium">{m.name}</span>
                </label>
              ))}
            </fieldset>
            {method && (
              <div aria-live="polite" className="rounded-lg border bg-muted p-3 text-sm">
                <p className="font-medium">Pay with {method.name}</p>
                <p className="mt-1 whitespace-pre-wrap break-words">{method.details}</p>
                {method.id === OTHER_PAYMENT_ID ? (
                  <label className="mt-2 block font-medium">
                    Payment method you have
                    <input name="paymentOther" maxLength={60} className={inputClass} />
                  </label>
                ) : (
                  <p className="mt-2 text-muted-foreground">
                    Place your order, send the total, then upload a screenshot of the payment on the next page.
                  </p>
                )}
              </div>
            )}
          </section>
        )}
      </div>

      <aside className="h-fit space-y-2 rounded-xl border bg-card p-4">
        <h2 className="font-heading text-xl">Your order</h2>
        {lines.map((line) => (
          <p key={line.key} className="flex justify-between gap-3 text-sm">
            <span>{line.quantity} × {line.name}{line.variantLabel && ` (${line.variantLabel})`}</span>
            <span>{formatMoney(line.price * line.quantity)}</span>
          </p>
        ))}
        <label className="block border-t pt-2 text-sm">
          Discount code (optional)
          <input
            name="code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            autoComplete="off"
            aria-invalid={Boolean(errors?.code)}
            aria-describedby={errors?.code ? "code-error" : "code-help"}
            className={`${inputClass} uppercase`}
          />
          {error("code")}
        </label>
        <p id="code-help" className="text-xs text-muted-foreground">
          One discount per order, and you get the best one. Returning customers with{" "}
          {formatMoney(store.offers.loyalty.minSpend)} in completed orders get {store.offers.loyalty.percent}% off
          automatically, using the same email and phone.
        </p>
        {discount && (
          <p className="flex justify-between gap-3 text-sm font-medium text-leaf">
            <span>{discount.label} ({discount.percent}% off)</span>
            <span>-{formatMoney(discount.amount)}</span>
          </p>
        )}
        <p className="flex justify-between border-t pt-2 text-sm">
          <span>Delivery</span>
          <span>{formatMoney(fee)}</span>
        </p>
        <p className="flex justify-between font-semibold">
          <span>Total</span>
          <span>{formatMoney(subtotal - (discount?.amount ?? 0) + fee)}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          {methods.length === 0
            ? `Pay on ${fulfilment === "DELIVERY" ? "delivery" : "pickup"}.`
            : method
              ? `Paying with ${method.name}.`
              : "Choose a payment option."}
        </p>
        {short && (
          <p role="status" className="rounded-lg border bg-muted p-3 text-sm">
            {short} <Link href="/shop" className="underline">Add more items</Link>
          </p>
        )}
        {result && !result.ok && result.message !== short && (
          <p role="alert" className="text-sm text-destructive">{result.message}</p>
        )}
        <Button type="submit" disabled={pending || Boolean(short)} className="h-11 w-full">
          {pending ? "Placing order…" : "Place order"}
        </Button>
      </aside>
    </form>
  );
}
