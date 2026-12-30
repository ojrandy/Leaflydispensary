import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { formatMoney } from "@/lib/money";
import { getAdminProducts } from "@/server/admin-queries";

export const metadata: Metadata = { title: "Products" };

export default async function ProductsPage() {
  const products = await getAdminProducts();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl">Products</h1>
        <div className="flex gap-2">
          <Link href="/admin/products/import" className={buttonVariants({ variant: "outline" })}>Import / export</Link>
          <Link href="/admin/products/new" className={buttonVariants()}>New product</Link>
        </div>
      </div>
      <ul className="divide-y rounded-xl border bg-card">
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/products/${p.id}`} className="flex flex-wrap justify-between gap-x-4 p-3 hover:bg-muted">
              <span className="font-medium">{p.name}</span>
              <span>{formatMoney(p.price)}</span>
              <span className="w-full text-sm text-muted-foreground">
                {p.sku ? `${p.sku} · ` : ""}{p.category.name} · {p.stock} in stock{p.active ? "" : " · Hidden"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
