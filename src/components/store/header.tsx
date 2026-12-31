import { Menu, Search, Tag } from "lucide-react";
import Link from "next/link";
import { CategoryArt } from "@/components/art/category-art";
import { CartDrawer } from "@/components/store/cart-drawer";
import { Drawer } from "@/components/store/drawer";
import { NavLink } from "@/components/store/nav-link";
import { NoticeBar } from "@/components/store/notice-bar";
import { Wordmark } from "@/components/wordmark";
import { store } from "@/config/store";
import { shopHref } from "@/lib/catalog";
import { holidayActive } from "@/lib/discounts";
import { getCategories } from "@/server/catalog";

const pages = [
  { href: "/shop", label: "Shop" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export async function Header() {
  const categories = await getCategories();

  return (
    <>
      <NoticeBar
        notices={[
          `This is our official website: ${store.domain}`,
          `Beware of scams: other websites or messages using the ${store.name} name may not be us`,
          ...(holidayActive() ? [`${store.offers.holiday.name}: ${store.offers.holiday.percent}% off until ${store.offers.holiday.endLabel}`] : []),
          `Pay on delivery or pickup. Adults ${store.minimumAge}+ only`,
        ]}
      />
      <header className="on-dark z-30 border-b border-white/10 bg-night/95 text-white shadow-raised backdrop-blur md:sticky md:top-0">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
          <Drawer
            title="Menu"
            side="left"
            triggerLabel="Open menu"
            triggerClassName="-ml-2 grid size-11 place-items-center rounded-lg md:hidden"
            trigger={<Menu className="size-6" aria-hidden />}
          >
            <nav aria-label="Menu" className="space-y-6 text-lg">
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link href={shopHref({ category: category.slug })} className="flex items-center gap-4 rounded-2xl bg-card p-3 font-semibold ring-1 ring-black/5">
                      <span className="grid size-14 place-items-center rounded-xl bg-cream">
                        <CategoryArt slug={category.slug} className="size-11" />
                      </span>
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul>
                {pages.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className="block py-2">{page.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Drawer>

          <Link href="/" className="text-lg sm:text-2xl">
            <Wordmark />
          </Link>

          <form action="/shop" role="search" className="order-last flex h-11 w-full items-center rounded-full border border-white/15 bg-white/10 pr-1 pl-4 transition-colors focus-within:border-accent focus-within:bg-white/15 md:order-none md:ml-8 md:flex-1">
            <Search className="size-4 text-white/60" aria-hidden />
            <input
              type="search"
              name="q"
              aria-label="Search products"
              placeholder="Search products and brands"
              className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-white/60"
            />
            <button type="submit" className="h-9 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground hover:brightness-110">
              Search
            </button>
          </form>

          <div className="ml-auto flex items-center gap-6 md:ml-4">
            <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
              {pages.map((page) => (
                <NavLink key={page.href} href={page.href}>{page.label}</NavLink>
              ))}
            </nav>
            <CartDrawer />
          </div>
        </div>

        {categories.length > 0 && (
          <nav aria-label="Categories" className="hidden border-t border-white/10 md:block">
            <ul className="mx-auto flex flex-nowrap items-center [justify-content:safe_center] gap-x-5 overflow-x-auto px-4 whitespace-nowrap lg:gap-x-7 xl:gap-x-9 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {categories.map((category) => (
                <li key={category.id} className="shrink-0">
                  <NavLink href={shopHref({ category: category.slug })}>
                    <span className="grid size-7 place-items-center rounded-full bg-cream">
                      <CategoryArt slug={category.slug} className="size-5" />
                    </span>
                    {category.name}
                  </NavLink>
                </li>
              ))}
              <li className="shrink-0">
                <NavLink href={shopHref({ deals: true })}>
                  <Tag className="size-4 text-accent" aria-hidden />
                  Deals
                </NavLink>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
