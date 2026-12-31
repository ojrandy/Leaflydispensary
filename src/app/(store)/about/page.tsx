import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, HandHeart, ScrollText, ShieldCheck } from "lucide-react";
import { CategoryArt } from "@/components/art/category-art";
import { Breadcrumbs, PageHeader } from "@/components/content/page-header";
import { store } from "@/config/store";
import { shopHref } from "@/lib/catalog";
import { getCategories } from "@/server/catalog";

export const metadata: Metadata = {
  title: "About us",
  description: `How ${store.name} works, what we stock and what we stand for.`,
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Clear information", text: "Weight, type and potency shown where we have them, so you can compare.", Icon: ScrollText },
  { title: "Adults only", text: `Age ${store.minimumAge}+ confirmed online and checked with ID at handover.`, Icon: ShieldCheck },
  { title: "Order with a person", text: "Each order is confirmed with you before it goes out.", Icon: HandHeart },
  { title: "Honest wording", text: "No medical promises and no invented reviews.", Icon: BadgeCheck },
];

export default async function AboutPage() {
  const categories = await getCategories();

  return (
    <div className="bands">
      <div className="space-y-10">
      <div className="space-y-6">
        <Breadcrumbs trail={[{ label: "About us" }]} />
        <PageHeader title={`About ${store.name}`} summary="An online menu for adults, with delivery or pickup and online payment." />
      </div>

      <section className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-heading text-3xl">What we do</h2>
          <p>{store.name} makes it simple to see what is available, compare it properly and order without creating an account.</p>
          <p>Browse the <Link href="/shop" className="font-medium text-leaf underline">full menu</Link>, learn the basics in our <Link href="/blog" className="font-medium text-leaf underline">guides</Link>, or read <Link href="/how-to-order" className="font-medium text-leaf underline">how ordering works</Link>.</p>
          <p className="rounded-xl bg-cream p-4 text-sm">{store.name} is a licensed dispensary. Licence number: <strong>{store.licence}</strong>.</p>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
          <Image src="/photos/greenhouse.jpg" alt="Plants growing in a greenhouse" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
        </div>
      </section>
      </div>

      <section aria-labelledby="choose" className="grid gap-6 md:grid-cols-2">
        <h2 id="choose" className="sr-only">Shopping with us</h2>
        <div className="space-y-3">
          <h3 className="font-heading text-2xl">How an order works</h3>
          <p>You choose your products and send the order with your name, phone number and email. We then contact you to confirm the details before anything goes out.</p>
          <p>You choose a payment option at checkout, pay, and upload a screenshot of the payment. We accept the order once we have checked it. No card details are collected on this website.</p>
        </div>
        <div className="space-y-3">
          <h3 className="font-heading text-2xl">Shopping responsibly</h3>
          <p>We sell to adults aged {store.minimumAge} and over only, and check valid photo ID at handover.</p>
          <p>If you are new to cannabis, start with a low strength and take your time. Our <Link href="/responsible-use" className="font-medium text-leaf underline">responsible use</Link> page covers the basics.</p>
        </div>
      </section>

      <section aria-labelledby="values">
        <h2 id="values" className="font-heading text-3xl">What we stand for</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, text, Icon }) => (
            <li key={title} className="rounded-2xl bg-card p-5 shadow-card ring-1 ring-black/5">
              <Icon className="size-8 text-leaf" aria-hidden />
              <h3 className="mt-3 font-heading text-xl">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="range">
        <h2 id="range" className="font-heading text-3xl">What we stock</h2>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={shopHref({ category: c.slug })} className="flex h-full flex-col items-center gap-2 rounded-2xl bg-cream p-4 text-center text-sm font-semibold hover:ring-2 hover:ring-primary">
                <CategoryArt slug={c.slug} className="size-12" />
                {c.name}
                <span className="text-xs font-normal text-muted-foreground">{c._count.products} products</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/shop" className="flex h-full flex-col items-center gap-2 rounded-2xl bg-cream p-4 text-center text-sm font-semibold hover:ring-2 hover:ring-primary">
              <CategoryArt slug="" className="size-12" />
              All products
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
