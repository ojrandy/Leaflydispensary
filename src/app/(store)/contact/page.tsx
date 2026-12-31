import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs, PageHeader } from "@/components/content/page-header";
import { store } from "@/config/store";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Get in touch with ${store.name} about an order or a product.`,
  alternates: { canonical: "/contact" },
};

const topics = [
  { title: "An order", text: "Include your order number.", subject: "Order question" },
  { title: "A product", text: "Tell us the product name.", subject: "Product question" },
  { title: "Privacy", text: "See or delete your data.", subject: "Privacy request" },
];

export default function ContactPage() {
  const details = [
    { label: "Email", value: store.email, href: `mailto:${store.email}`, Icon: Mail },
    { label: "Phone", value: store.phone, href: store.phone && `tel:${store.phone}`, Icon: Phone },
    { label: "Address", value: store.address, href: "", Icon: MapPin },
    { label: "Hours", value: store.hours, href: "", Icon: Clock },
  ];

  return (
    <div className="bands">
      <div className="space-y-10">
      <div className="space-y-6">
        <Breadcrumbs trail={[{ label: "Contact us" }]} />
        <PageHeader title="Contact us" summary="Questions about an order, a product or your data? Write to us and a person will read your message." />
      </div>

      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {details.map(({ label, value, href, Icon }) => (
          <div key={label} className="rounded-2xl bg-card p-5 shadow-card ring-1 ring-black/5">
            <Icon className="size-7 text-leaf" aria-hidden />
            <dt className="mt-3 text-sm text-muted-foreground">{label}</dt>
            <dd className="font-semibold break-words">
              {href ? <a href={href} className="underline">{value}</a> : value || "To be confirmed"}
            </dd>
          </div>
        ))}
      </dl>
      </div>

      <section aria-labelledby="before" className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <h2 id="before" className="font-heading text-3xl">Before you write</h2>
          <p>A few details help us answer you the first time:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Your order number, if it is about an order</li>
            <li>The name and size of the product</li>
            <li>A photo, if something arrived damaged or wrong</li>
            <li>The phone number or email you used to order</li>
          </ul>
          <p>To change or cancel an order, write as soon as possible. You can cancel any time before it is handed over.</p>
        </div>
        <div className="space-y-3">
          <h2 className="font-heading text-3xl">Stay safe</h2>
          <p>Our official website is <strong>{store.domain}</strong> and our email is <strong>{store.email}</strong>. Treat other websites or messages using our name with care.</p>
          <p>Pay only to the details shown at checkout or on your order page on this website. If anyone sends you different payment details in our name, do not pay, and tell us.</p>
          <p className="rounded-xl bg-card p-4 text-sm">Licence number: <strong>{store.licence}</strong></p>
        </div>
      </section>

      <section aria-labelledby="write">
        <h2 id="write" className="font-heading text-3xl">Write to us about</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {topics.map((t) => (
            <li key={t.title}>
              <a href={`mailto:${store.email}?subject=${encodeURIComponent(t.subject)}`} className="block h-full rounded-2xl bg-card p-5 shadow-card ring-1 ring-black/5 hover:ring-2 hover:ring-primary">
                <span className="font-heading text-xl">{t.title}</span>
                <span className="mt-1 block text-sm">{t.text}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          Quick answers are often in the <Link href="/faq" className="font-medium text-leaf underline">FAQ</Link>. In a medical
          emergency, call your local emergency number, not us.
        </p>
      </section>
    </div>
  );
}
