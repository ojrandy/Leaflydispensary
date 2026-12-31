import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { Pager } from "@/components/admin/pager";
import { SearchForm } from "@/components/admin/search-form";
import { tableHeadClass } from "@/components/admin/styles";
import { buttonVariants } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { getAdminProducts, PAGE_SIZE } from "@/server/admin-queries";
import { LOW_STOCK } from "@/server/dashboard-queries";

export const metadata: Metadata = { title: "Products" };

type Params = { q?: string | string[]; page?: string | string[]; stock?: string | string[] };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const page = Math.floor(Math.min(Math.max(1, Number(params.page) || 1), 10_000));
  const lowStock = params.stock === "low";
  const { products, total } = await getAdminProducts({ q, page, lowStock });
  const href = (next: number) => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (lowStock) query.set("stock", "low");
    if (next > 1) query.set("page", String(next));
    return query.size ? `/admin/products?${query}` : "/admin/products";
  };

  return (
    <div className="space-y-4">
      <PageHeader title="Products" description={`${total} ${lowStock ? "low on stock" : total === 1 ? "product" : "products"}`}>
        <Link href="/admin/products/import" className={buttonVariants({ variant: "outline", className: "h-10 px-4" })}>Import / export</Link>
        <Link href="/admin/products/new" className={buttonVariants({ className: "h-10 px-4" })}>New product</Link>
      </PageHeader>
      <div className="flex flex-wrap items-center gap-3">
        <SearchForm action="/admin/products" q={q} label="Name, SKU, brand or category" hidden={lowStock ? { stock: "low" } : undefined} />
        <Link
          href={lowStock ? "/admin/products" : "/admin/products?stock=low"}
          aria-current={lowStock ? "true" : undefined}
          className="rounded-full border bg-card px-3 py-1.5 text-sm font-medium hover:border-primary aria-current:border-primary aria-current:bg-primary aria-current:text-white"
        >
          Low stock only
        </Link>
      </div>
      {products.length === 0 ? (
        <p className="rounded-2xl border bg-card p-8 text-center text-muted-foreground">No products found.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-card shadow-card">
          <table className="w-full table-fixed text-sm">
            <thead className={tableHeadClass}>
              <tr>
                <th className="w-[58%] sm:w-1/2">Product</th>
                <th className="hidden md:table-cell">Category</th>
                <th className="!text-right">Price</th>
                <th className="!text-right">Stock</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t transition-colors hover:bg-muted/50">
                  <td className="px-4 py-2.5">
                    <Link href={`/admin/products/${p.id}`} className="group flex items-center gap-3">
                      {p.images[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element -- uploads are served by their own route
                        <img src={`/uploads/${p.images[0].path}`} alt="" loading="lazy" className="size-11 shrink-0 rounded-lg border object-cover" />
                      ) : (
                        <span aria-hidden className="size-11 shrink-0 rounded-lg border border-dashed bg-muted" />
                      )}
                      <span className="min-w-0">
                        <span className="block truncate font-semibold group-hover:text-primary">{p.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{p.sku ?? "No SKU"}{p.active ? "" : " · Hidden"}</span>
                      </span>
                    </Link>
                  </td>
                  <td className="hidden truncate px-4 md:table-cell">{p.category.name}</td>
                  <td className="px-4 text-right tabular-nums">{formatMoney(p.price)}</td>
                  <td className="px-4 text-right">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${p.stock === 0 ? "bg-[#FBE9E7] text-destructive" : p.stock <= LOW_STOCK ? "bg-accent/25 text-[#7A560C]" : "bg-primary/10 text-primary"}`}>
                      {p.stock}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={page} pages={Math.ceil(total / PAGE_SIZE)} href={href} />
    </div>
  );
}
