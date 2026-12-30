import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductImage } from "@/components/ProductImage";
import styles from "@/components/catalog.module.css";
import { formatRange, getCategories, getProducts, parseQuery } from "@/lib/registry-catalog";

export const metadata: Metadata = { title: "Products", description: "Browse products by category, strain type and producer." };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default function ProductsPage({ searchParams }: Props) {
  return (
    <div className={styles.page}>
      <Suspense fallback={<p className={styles.muted}>Loading products…</p>}>
        <Catalogue searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Catalogue({ searchParams }: Props) {
  const query = parseQuery(await searchParams);
  const [result, categories] = await Promise.all([getProducts(query), getCategories()]);
  const active = categories.find((c) => c.slug === query.category);

  const href = (changes: Record<string, string | number | undefined>) => {
    const merged = { q: query.q, category: query.category, subcategory: query.subcategory, strain: query.strain, since: query.since, ...changes };
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(merged)) if (value) params.set(key, String(value));
    const text = params.toString();
    return text ? `/products?${text}` : "/products";
  };

  return (
    <>
      <h1>{active?.name ?? "All products"}</h1>

      <form action="/products" className={styles.search}>
        {query.category && <input type="hidden" name="category" value={query.category} />}
        {query.subcategory && <input type="hidden" name="subcategory" value={query.subcategory} />}
        {query.since && <input type="hidden" name="since" value={query.since} />}
        <input type="search" name="q" defaultValue={query.q} placeholder="Search name, brand or producer" aria-label="Search products" />
        <select name="strain" defaultValue={query.strain ?? ""} aria-label="Strain type">
          <option value="">Any strain type</option>
          <option value="indica">Indica</option>
          <option value="sativa">Sativa</option>
          <option value="hybrid">Hybrid</option>
        </select>
        <button type="submit">Search</button>
      </form>

      <nav className={styles.chips} aria-label="Categories">
        <Link href={href({ category: undefined, subcategory: undefined })} aria-current={!query.category ? "page" : undefined}>All</Link>
        {categories.map((c) => (
          <Link key={c.slug} href={href({ category: c.slug, subcategory: undefined })} aria-current={c.slug === query.category ? "page" : undefined}>{c.name}</Link>
        ))}
      </nav>
      {active && active.subcategories.length > 1 && (
        <nav className={styles.chips} aria-label="Subcategories">
          {active.subcategories.map((s) => (
            <Link key={s.slug} href={href({ subcategory: s.slug === query.subcategory ? undefined : s.slug })} aria-current={s.slug === query.subcategory ? "page" : undefined}>{s.name}</Link>
          ))}
        </nav>
      )}

      <p className={styles.muted}>{result.total.toLocaleString("en")} {result.total === 1 ? "product" : "products"}</p>
      {result.total === 0 && <p>Nothing matches those filters. <Link href="/products">Clear them</Link></p>}

      <ul className={styles.grid}>
        {result.products.map((p) => {
          const thc = formatRange(p.thcMin, p.thcMax);
          return (
            <li key={p.id}>
              <Link href={`/products/${p.slug}`} prefetch={false} className={styles.card}>
                <ProductImage src={p.imageUrl} name={p.name} category={p.category} />
                <span className={styles.muted}>{p.brand ?? p.producer}</span>
                <strong>{p.name}</strong>
                <span className={styles.muted}>{[p.subcategory, p.strainType, thc && `THC ${thc}`].filter(Boolean).join(" · ")}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {result.pageCount > 1 && (
        <nav className={styles.pager} aria-label="Pages">
          {result.page > 1 ? <Link href={href({ page: result.page - 1 })}>Previous</Link> : <span />}
          <span>Page {result.page} of {result.pageCount}</span>
          {result.page < result.pageCount ? <Link href={href({ page: result.page + 1 })}>Next</Link> : <span />}
        </nav>
      )}
    </>
  );
}
