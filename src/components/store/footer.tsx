import Link from "next/link";
import { Leaf } from "@/components/art/leaf";
import { Wordmark } from "@/components/wordmark";
import { store } from "@/config/store";
import { shopHref } from "@/lib/catalog";
import { getCategories } from "@/server/catalog";

export async function Footer() {
  const categories = await getCategories();
  const contacts = [store.address, store.phone, store.email, store.hours].filter(Boolean);
  const columns = [
    {
      title: "Shop",
      links: [
        { href: "/shop", label: "All products" },
        ...categories.map((c) => ({ href: shopHref({ category: c.slug }), label: c.name })),
      ],
    },
    {
      title: "Information",
      links: ["about", "contact", "privacy", "terms"].map((page) => ({
        href: `/${page}`,
        label: page[0].toUpperCase() + page.slice(1),
      })),
    },
  ];

  return (
    <footer className="on-dark relative mt-20 overflow-hidden bg-night text-white">
      <Leaf className="absolute -top-6 -right-14 h-80 rotate-[30deg] text-white/5" />
      <div className="relative mx-auto grid max-w-[1200px] gap-8 px-4 py-12 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl"><Wordmark /></p>
          <p className="mt-3 max-w-xs text-white/70">Order online for delivery or pickup, and pay on arrival.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-semibold text-accent">{column.title}</h2>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-white hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="font-semibold text-accent">Contact</h2>
          {contacts.map((line) => (
            <p key={line} className="mt-3 text-white/80">{line}</p>
          ))}
        </div>
      </div>
      <p className="relative border-t border-white/10 px-4 py-4 text-center text-xs text-white/60">
        For adults aged {store.minimumAge} and over only. © {store.name}
      </p>
    </footer>
  );
}
