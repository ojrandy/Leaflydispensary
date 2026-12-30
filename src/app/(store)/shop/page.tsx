import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/store/product-grid";
import { Button } from "@/components/ui/button";
import { parseShopParams, shopHref, sortOptions } from "@/lib/catalog";
import { getCategories, getProducts } from "@/server/catalog";

export const metadata: Metadata = { title: "Shop" };

export default async function Shop({ searchParams }: PageProps<"/shop">) {
  const params = parseShopParams(await searchParams);
  const [categories, products] = await Promise.all([getCategories(), getProducts(params)]);

  const chips = [{ slug: "", name: "All" }, ...categories];

  return (
    <div className="space-y-5">
      <h1 className="font-heading text-3xl">{params.q ? `Results for “${params.q}”` : "Shop"}</h1>

      <nav aria-label="Categories" className="flex flex-wrap gap-2">
        {chips.map((chip) => {
          const current = chip.slug === params.category;
          return (
            <Link
              key={chip.slug}
              href={shopHref({ ...params, category: chip.slug })}
              aria-current={current ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-sm ${current ? "bg-primary text-primary-foreground" : "bg-card"}`}
            >
              {chip.name}
            </Link>
          );
        })}
      </nav>

      <form key={params.sort} className="flex items-center gap-2 text-sm">
        {params.q && <input type="hidden" name="q" value={params.q} />}
        {params.category && <input type="hidden" name="category" value={params.category} />}
        <label htmlFor="sort">Sort by</label>
        <select id="sort" name="sort" defaultValue={params.sort} className="h-9 rounded-lg border bg-card px-2">
          {Object.entries(sortOptions).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <Button type="submit" variant="outline" className="h-9">Apply</Button>
      </form>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <p>
          No products found. <Link href="/shop" className="underline">View all products</Link>
        </p>
      )}
    </div>
  );
}
