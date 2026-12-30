import Link from "next/link";
import { ProductGrid } from "@/components/store/product-grid";
import { buttonVariants } from "@/components/ui/button";
import { store } from "@/config/store";
import { shopHref } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { getCategories, getFeaturedProducts } from "@/server/catalog";

export default async function Home() {
  const [categories, featured] = await Promise.all([getCategories(), getFeaturedProducts()]);

  return (
    <div className="space-y-10">
      <section className="rounded-xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-20">
        <h1 className="max-w-xl font-heading text-3xl sm:text-5xl">Order online from {store.name}</h1>
        <p className="mt-3 max-w-md opacity-90">Browse the menu and pay on delivery or pickup.</p>
        <Link
          href="/shop"
          className={cn(buttonVariants(), "mt-6 h-11 bg-accent px-6 text-accent-foreground hover:bg-accent/90")}
        >
          Shop now
        </Link>
      </section>

      <section aria-labelledby="categories">
        <h2 id="categories" className="mb-4 font-heading text-2xl">Shop by category</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={shopHref({ category: category.slug })}
                className="block h-full rounded-xl border bg-card p-5 font-medium hover:border-accent"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="featured">
          <h2 id="featured" className="mb-4 font-heading text-2xl">Featured</h2>
          <ProductGrid products={featured} />
        </section>
      )}
    </div>
  );
}
