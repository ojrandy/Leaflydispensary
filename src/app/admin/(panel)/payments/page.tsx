import type { Metadata } from "next";
import { PageHeader } from "@/components/admin/page-header";
import { ActionForm } from "@/components/admin/action-form";
import { cardClass, inputClass } from "@/components/admin/styles";
import { PaymentLogo } from "@/components/payment-logo";
import { savePaymentMethod } from "@/server/admin";
import { getPaymentMethods } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Payments" };

type Method = Awaited<ReturnType<typeof getPaymentMethods>>[number];

function Fields({ method }: { method?: Method }) {
  return (
    <>
      {method && <input type="hidden" name="id" value={method.id} />}
      <label className="flex min-h-11 items-center gap-2 font-medium">
        <input type="checkbox" name="enabled" defaultChecked={method?.enabled} className="size-5" />
        Show at checkout
      </label>
      <label className="block">
        Name
        <input name="name" defaultValue={method?.name} required maxLength={60} className={inputClass} />
      </label>
      <label className="block">
        Payment details shown to the customer (account name, number, tag or wallet address)
        <textarea name="details" rows={4} maxLength={1000} defaultValue={method?.details} className={inputClass} />
      </label>
      <label className="block">
        Logo (optional; JPG, PNG or WebP)
        <input name="logo" type="file" accept="image/jpeg,image/png,image/webp" className={inputClass} />
      </label>
    </>
  );
}

export default async function PaymentsPage() {
  const methods = await getPaymentMethods();
  const on = methods.filter((m) => m.enabled).length;

  return (
    <div className="max-w-2xl space-y-4">
      <PageHeader title="Payment options" />
      <p>
        {on} of {methods.length} switched on.
        {on === 0 && " With none on, customers pay on delivery or pickup."}
      </p>
      <ul className="space-y-2">
        {methods.map((method) => (
          <li key={method.id}>
            <details className={cardClass}>
              <summary className="flex cursor-pointer items-center gap-3">
                <PaymentLogo name={method.name} logo={method.logo} />
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{method.name}</span>
                  <span className="block text-sm text-muted-foreground">{method.category}</span>
                </span>
                <span className={method.enabled ? "font-semibold text-leaf" : "text-muted-foreground"}>
                  {method.enabled ? "On" : "Off"}
                </span>
              </summary>
              <ActionForm action={savePaymentMethod} submitLabel="Save" className="mt-3 space-y-3">
                <Fields method={method} />
              </ActionForm>
            </details>
          </li>
        ))}
      </ul>
      <details className={cardClass}>
        <summary className="cursor-pointer font-medium">Add another payment option</summary>
        <ActionForm action={savePaymentMethod} submitLabel="Add" className="mt-3 space-y-3">
          <Fields />
        </ActionForm>
      </details>
    </div>
  );
}
