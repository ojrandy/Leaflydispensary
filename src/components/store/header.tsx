import { Search } from "lucide-react";
import Link from "next/link";
import { CartLink } from "@/components/store/cart-link";
import { store } from "@/config/store";

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3">
        <Link href="/" className="font-heading text-2xl">
          {store.name}
        </Link>
        <nav aria-label="Main" className="ml-auto flex items-center gap-5 sm:order-last sm:ml-0">
          <Link href="/shop" className="font-medium hover:text-accent">
            Shop
          </Link>
          <CartLink />
        </nav>
        <form action="/shop" role="search" className="flex w-full sm:ml-auto sm:max-w-sm sm:flex-1">
          <input
            type="search"
            name="q"
            aria-label="Search products"
            placeholder="Search products"
            className="h-10 min-w-0 flex-1 rounded-l-lg bg-card px-3 text-foreground"
          />
          <button type="submit" aria-label="Search" className="rounded-r-lg bg-accent px-3 text-accent-foreground">
            <Search className="size-5" aria-hidden />
          </button>
        </form>
      </div>
    </header>
  );
}
