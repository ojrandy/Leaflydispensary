// Written sections of the home page. Only state what the shop actually does.
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { store } from "@/config/store";

const promises = [
  { title: "Clear labels", text: "Strain type, size and potency where the product lists them." },
  { title: "Prices up front", text: "The price is on the card, and you pay when you receive your order." },
  { title: "Confirmed by a person", text: "We contact you to confirm every order before it goes out." },
];

export function Story() {
  return (
    <section aria-labelledby="story" className="reveal grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className="relative pb-10 pl-4">
        <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-raised">
          <Image src="/photos/garden.jpg" alt="Flowering cannabis plants" fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
        </div>
        <div className="absolute bottom-0 left-0 aspect-square w-2/5 overflow-hidden rounded-3xl border-8 border-background shadow-raised">
          <Image src="/photos/bud.jpg" alt="Close-up of a dried flower" fill sizes="240px" className="object-cover" />
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold tracking-widest text-leaf uppercase">Why order here</p>
        <h2 id="story" className="mt-2 font-heading text-3xl text-balance sm:text-5xl">A simpler way to shop the dispensary</h2>
        <dl className="mt-8 space-y-5">
          {promises.map((promise) => (
            <div key={promise.title} className="border-l-2 border-accent pl-4">
              <dt className="font-semibold">{promise.title}</dt>
              <dd className="text-muted-foreground">{promise.text}</dd>
            </div>
          ))}
        </dl>
        <Link href="/about" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:bg-primary/85">
          About {store.name}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

const guides = [
  { title: "Reading a label", text: "THC and CBD percentages show strength. Higher THC means stronger effects, so compare before you choose.", photo: "/photos/dew.jpg" },
  { title: "Start low, go slow", text: "Edibles can take up to two hours to take effect. Wait before you take any more.", photo: "/photos/seedling.jpg" },
  { title: "Use it responsibly", text: "Never drive after using cannabis. Keep products locked away from children and pets.", photo: "/photos/sunlit-leaf.jpg" },
];

export function Guide() {
  return (
    <section aria-labelledby="guide" className="reveal">
      <p className="text-xs font-semibold tracking-widest text-leaf uppercase">Good to know</p>
      <h2 id="guide" className="font-heading text-2xl sm:text-3xl">Before you order</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.title} className="group overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-black/5">
            <div className="relative aspect-video overflow-hidden">
              <Image src={guide.photo} alt="" fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover transition-transform duration-600 ease-out-soft group-hover:scale-110" />
            </div>
            <div className="p-5">
              <h3 className="font-heading text-xl">{guide.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{guide.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const questions = [
  { q: "Do I need an account?", a: "No. Add products to your cart and check out as a guest." },
  { q: "How do I pay?", a: "You pay when your order is delivered or when you collect it. Nothing is paid online." },
  { q: "Can I collect my order?", a: "Yes. Choose pickup or delivery at checkout." },
  { q: "What happens after I send my order?", a: "You get an order number and a confirmation email, and we contact you to confirm the details." },
  { q: "Who can order?", a: `Only adults aged ${store.minimumAge} or over.` },
];

export function Faq() {
  return (
    <section aria-labelledby="faq" className="reveal mx-auto max-w-3xl">
      <h2 id="faq" className="text-center font-heading text-3xl sm:text-4xl">Questions, answered</h2>
      <div className="mt-6 space-y-3">
        {questions.map(({ q, a }) => (
          <details key={q} className="group rounded-2xl bg-card px-5 shadow-card ring-1 ring-black/5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <Plus className="size-5 shrink-0 text-leaf transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="pb-4 text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
