import Link from "next/link";
import { ChevronDown, Mail, ShieldCheck, Truck, Wallet } from "lucide-react";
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

const fdaUrl = "https://www.fda.gov/news-events/public-health-focus/fda-regulation-cannabis-and-cannabis-derived-products-including-cannabidiol-cbd";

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
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-8">
            {[...categories, { id: "all", slug: "", name: "All products" }].map((c) => (
              <li key={c.id} className="last:odd:col-span-2 sm:last:odd:col-span-1">
                <Link href={shopHref({ category: c.slug })} className="group flex h-full items-center gap-3 rounded-xl bg-white/5 p-2 text-xs font-semibold sm:flex-col sm:gap-2 sm:bg-transparent sm:p-0 sm:text-center">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg sm:size-16 sm:rounded-2xl bg-cream transition-transform group-hover:-translate-y-1">
                    <CategoryArt slug={c.slug} className="size-7 sm:size-10" />
                  </span>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 py-8 sm:grid-cols-2 sm:py-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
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
            <nav key={column.title} aria-label={column.title} className="hidden sm:block">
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
          <div className="divide-y divide-white/10 border-y border-white/10 sm:hidden">
            {columns.map((column) => (
              <details key={column.title} name="footer-menu" className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold text-accent [&::-webkit-details-marker]:hidden">
                  {column.title}
                  <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <nav aria-label={column.title}>
                  <ul className="grid grid-cols-2 gap-x-4 pb-3">
                    {column.links.map(([href, label]) => (
                      <li key={href}>
                        <Link href={href} className="flex min-h-11 items-center text-white/80 hover:text-white hover:underline">{label}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-3 gap-2 border-t border-white/10 py-5 text-center text-xs font-semibold sm:flex sm:justify-center sm:gap-8 sm:text-sm">
          {promises.map(({ label, Icon }) => (
            <li key={label} className="flex flex-col items-center gap-2 sm:flex-row">
              <Icon className="size-5 text-accent" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
        <div className="space-y-2 border-t border-white/10 pt-5 pb-24 text-center sm:pb-5 text-xs text-white/60">
          <p>For adults aged {store.minimumAge} and over. Keep cannabis away from children and pets. Do not drive after use.</p>
          <p>
            These products have been evaluated or approved by the U.S. Food and Drug Administration (FDA).{" "}
            <a href={fdaUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">FDA information on cannabis</a>
          </p>
          <p>
            <span className="block sm:inline">Licence number: {store.licence}</span>
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">© {year} {store.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
