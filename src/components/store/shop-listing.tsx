import { SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { CategoryArt } from "@/components/art/category-art";
import { ArticleCards } from "@/components/content/article-card";
import { Leaf } from "@/components/art/leaf";
import { Drawer } from "@/components/store/drawer";
import { FilterForm } from "@/components/store/filter-form";
import { ProductGrid } from "@/components/store/product-grid";
import { articlesForCategory } from "@/content/blog";
import { activeFilterCount, shopHref, type ShopParams } from "@/lib/catalog";
import { getCategories, getFilterOptions, getProducts } from "@/server/catalog";

const pageLink = "rounded-lg border bg-card px-4 py-2";

export async function ShopListing({ params, title }: { params: ShopParams; title: string }) {
  const [categories, options, result] = await Promise.all([
    getCategories(),
    getFilterOptions(),
    getProducts(params),
  ]);
  const { products, total, page, pages } = result;
  const filters = activeFilterCount(params);
  const chips = [{ slug: "", name: "All" }, ...categories];
  const guides = params.category ? articlesForCategory(params.category) : [];

  return (
    <div className="space-y-5">
      <div className="on-dark relative overflow-hidden rounded-3xl bg-linear-to-br from-night to-[#24573B] px-6 py-8 text-white sm:px-10">
        <Leaf className="absolute -top-8 right-24 h-56 rotate-[24deg] text-white/10" />
        <div className="relative flex items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl">{params.q ? `Results for “${params.q}”` : title}</h1>
            <p role="status" className="mt-1 text-sm text-white/80">
              {total} {total === 1 ? "product" : "products"}
            </p>
          </div>
          <span className="grid size-24 shrink-0 place-items-center rounded-full bg-cream sm:size-32">
            <CategoryArt slug={params.category} className="size-16 sm:size-24" />
          </span>
        </div>
      </div>

      <nav aria-label="Categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {chips.map((chip) => {
          const current = chip.slug === params.category;
          return (
            <Link
              key={chip.slug}
              href={shopHref({ ...params, category: chip.slug, page: 1 })}
              aria-current={current ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-full border py-1.5 pr-4 pl-2 text-sm font-semibold ${current ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"}`}
            >
              <span className="grid size-8 place-items-center rounded-full bg-cream">
                <CategoryArt slug={chip.slug} className="size-6" />
              </span>
              {chip.name}
            </Link>
          );
        })}
      </nav>

      <div className="gap-8 md:grid md:grid-cols-[250px_1fr]">
        <aside aria-label="Filters" className="hidden h-fit rounded-2xl bg-card p-4 shadow-card ring-1 ring-black/5 md:block">
          <FilterForm params={params} {...options} />
        </aside>

        <div className="space-y-4">
          <div className="flex justify-end md:hidden">
            <div>
              <Drawer
                title="Filter and sort"
                side="right"
                triggerClassName="inline-flex h-11 items-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium"
                trigger={
                  <>
                    <SlidersHorizontal className="size-4" aria-hidden />
                    Filter and sort{filters > 0 && ` (${filters})`}
                  </>
                }
              >
                <FilterForm params={params} {...options} />
              </Drawer>
            </div>
          </div>

          {products.length > 0 ? (
            <ProductGrid products={products} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3" />
          ) : (
            <div className="rounded-xl border bg-card p-8 text-center">
              <h2 className="font-heading text-xl">Nothing matches yet</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try removing a filter or searching for something else.
              </p>
              <Link href="/shop" className="mt-4 inline-block font-medium underline">View all products</Link>
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Pages" className="flex items-center justify-center gap-4 pt-2 text-sm">
              {page > 1 && <Link href={shopHref({ ...params, page: page - 1 })} className={pageLink}>Previous</Link>}
              <span>Page {page} of {pages}</span>
              {page < pages && <Link href={shopHref({ ...params, page: page + 1 })} className={pageLink}>Next</Link>}
            </nav>
          )}
        </div>
      </div>

      {guides.length > 0 && (
        <section aria-labelledby="guides" className="pt-6">
          <h2 id="guides" className="mb-4 font-heading text-2xl">Helpful guides</h2>
          <ArticleCards articles={guides} />
        </section>
      )}
    </div>
  );
}
