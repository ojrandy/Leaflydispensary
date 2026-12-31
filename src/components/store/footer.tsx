import Link from "next/link";
import { Mail, ShieldCheck, Truck, Wallet } from "lucide-react";
import { CategoryArt } from "@/components/art/category-art";
import { Leaf } from "@/components/art/leaf";
import { Wordmark } from "@/components/wordmark";
import { store } from "@/config/store";
import { shopHref } from "@/lib/catalog";
import { getCategories } from "@/server/catalog";

const columns = [
  {
    title: "Company",
    links: [["/shop", "Shop all products"], ["/about", "About us"], ["/contact", "Contact"], ["/blog", "Guides and blog"], ["/directory", "Product directory"]],
  },
  {
    title: "Help",
    links: [["/how-to-order", "How to order"], ["/delivery", "Delivery and pickup"], ["/returns", "Returns and refunds"], ["/faq", "FAQ"], ["/responsible-use", "Responsible use"]],
  },
  {
    title: "Legal",
    links: [["/terms", "Terms of sale"], ["/privacy", "Privacy policy"], ["/cookies", "Cookie policy"], ["/age-policy", "Age policy"], ["/accessibility", "Accessibility"]],
  },
];

const promises = [
  { label: "Delivery or pickup", Icon: Truck },
  { label: "Pay online", Icon: Wallet },
  { label: `Adults ${store.minimumAge}+ only`, Icon: ShieldCheck },
];

export async function Footer() {
  const categories = await getCategories();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative mt-20 overflow-hidden bg-night text-sm text-white">
      <Leaf className="absolute -top-6 -right-14 h-80 rotate-[30deg] text-white/5" />
      <div className="relative mx-auto max-w-[1200px] px-4">
        <nav aria-label="Shop by category" className="border-b border-white/10 py-8">
          <ul className="grid grid-cols-4 gap-3 md:grid-cols-8">
            {[...categories, { id: "all", slug: "", name: "All products" }].map((c) => (
              <li key={c.id}>
                <Link href={shopHref({ category: c.slug })} className="group flex flex-col items-center gap-2 text-center text-xs font-semibold">
                  <span className="grid size-16 place-items-center rounded-2xl bg-cream transition-transform group-hover:-translate-y-1">
                    <CategoryArt slug={c.slug} className="size-10" />
                  </span>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-xs text-white/70">An online menu for adults. Order for delivery or pickup, and pay online.</p>
            <a href={`mailto:${store.email}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-accent hover:underline">
              <Mail className="size-4" aria-hidden />
              {store.email}
            </a>
            {[store.phone, store.address, store.hours].filter(Boolean).map((line) => (
              <p key={line} className="mt-2 text-white/80">{line}</p>
            ))}
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-semibold text-accent">{column.title}</h2>
              <ul className="mt-3 space-y-2">
                {column.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-white/80 hover:text-white hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 py-5 font-semibold">
          {promises.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="size-5 text-accent" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
        <div className="space-y-1 border-t border-white/10 py-5 text-center text-xs text-white/60">
          <p>For adults aged {store.minimumAge} and over. Keep cannabis away from children and pets. Do not drive after use.</p>
          <p>Photos: <a href="https://commons.wikimedia.org/wiki/File:CBD_Pre-Rolled_Joints.jpg" className="underline">pre-rolls by elsaolofsson</a> and <a href="https://commons.wikimedia.org/wiki/File:Vaporizer_Pen_(25561900476).jpg" className="underline">vape pen by Lindsay Fox</a> (CC BY 2.0), <a href="https://commons.wikimedia.org/wiki/File:White_Tahoe_Cookie.jpg" className="underline">buds by Beeblebrox</a>, <a href="https://commons.wikimedia.org/wiki/File:Cannabis_Dispensary_flower.jpg" className="underline">jars by Cannabis Tours</a> and <a href="https://commons.wikimedia.org/wiki/File:Cannabis_Nug.jpg" className="underline">flower by PhillipGallantMedia</a> (CC BY-SA 4.0), cropped.</p>
          <p>Licence number: {store.licence} · © {year} {store.name}</p>
        </div>
      </div>
    </footer>
  );
}
