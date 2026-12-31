import type { Metadata } from "next";
import { ShieldCheck, UserCheck, Wallet } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EffectIcon } from "@/components/art/effect-icon";
import { ArticleCards } from "@/components/content/article-card";
import { AddToCart } from "@/components/store/add-to-cart";
import { Gallery } from "@/components/store/gallery";
import { ProductGrid } from "@/components/store/product-grid";
import { store } from "@/config/store";
import { articlesForCategory } from "@/content/blog";
import { MAX_QUANTITY } from "@/lib/cart";
import { shopHref } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { currentPrice } from "@/lib/pricing";
import { strainTypes } from "@/lib/product-fields";
import { getProduct, getRelatedProducts } from "@/server/catalog";

const LOW_STOCK = 5;

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    alternates: { canonical: `/product/${product.slug}` },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const price = currentPrice(product);
  const guides = articlesForCategory(product.category.slug);
  const category = shopHref({ category: product.category.slug });
  const potency = [
    { label: "THC", value: product.thc },
    { label: "CBD", value: product.cbd },
  ].filter((p): p is { label: string; value: number } => p.value !== null);
  const chips = [
    { label: "Effects", values: product.effects, href: (v: string) => shopHref({ effect: v }) },
    { label: "Flavours", values: product.flavours, href: null },
  ].filter((group) => group.values.length > 0);

  return (
    // Room at the bottom for the add to cart bar on phones.
    <div className="bands pb-20 md:pb-0">
      <article>
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-x-2">
            <li><Link href="/shop" className="hover:underline">Shop</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={category} className="hover:underline">{product.category.name}</Link></li>
          </ol>
        </nav>

        <div className="grid gap-8 md:grid-cols-2">
          <Gallery images={product.images} />
          <div>
            {product.brand && (
              <p className="text-sm tracking-wide text-muted-foreground uppercase">{product.brand}</p>
            )}
            <h1 className="mt-1 font-heading text-3xl sm:text-4xl">{product.name}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              {product.strainType !== "NONE" && (
                <Link
                  href={shopHref({ strain: product.strainType.toLowerCase() as "indica" | "sativa" | "hybrid" })}
                  className="rounded-full bg-primary px-3 py-1 text-primary-foreground"
                >
                  {strainTypes[product.strainType]}
                </Link>
              )}
              {product.unit && <span className="rounded-full border bg-card px-3 py-1">{product.unit}</span>}
            </p>

            <p className="mt-4 text-3xl font-semibold text-primary">
              {formatMoney(price)}
              {price < product.price && (
                <s className="ml-3 text-lg font-normal text-muted-foreground">
                  <span className="sr-only">Was </span>
                  {formatMoney(product.price)}
                </s>
              )}
            </p>
            <p className={`mt-1 text-sm ${product.stock > 0 ? "text-muted-foreground" : "text-destructive"}`}>
              {product.stock <= 0
                ? "Out of stock"
                : product.stock <= LOW_STOCK
                  ? `Only ${product.stock} left`
                  : "In stock"}
            </p>

            {product.stock > 0 && (
              <AddToCart
                productId={product.id}
                name={product.name}
                price={formatMoney(price)}
                max={Math.min(product.stock, MAX_QUANTITY)}
              />
            )}

            <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
              {[
                { label: "Pay on delivery or pickup", Icon: Wallet },
                { label: "No account needed", Icon: UserCheck },
                { label: `Adults ${store.minimumAge}+ only`, Icon: ShieldCheck },
              ].map(({ label, Icon }) => (
                <li key={label} className="rounded-2xl bg-cream p-3">
                  <Icon className="mx-auto mb-1 size-6 text-leaf" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>

            {potency.length > 0 && (
              <dl className="mt-6 space-y-3 rounded-xl border bg-card p-4">
                {potency.map(({ label, value }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm">
                      <dt className="font-medium">{label}</dt>
                      <dd>{value}%</dd>
                    </div>
                    <div aria-hidden className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(value, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </dl>
            )}

            {chips.map((group) => (
              <div key={group.label} className="mt-4">
                <h2 className="text-sm font-medium">{group.label}</h2>
                <ul className="mt-2 flex flex-wrap gap-2 text-sm capitalize">
                  {group.values.map((value) => (
                    <li key={value}>
                      {group.href ? (
                        <Link href={group.href(value)} className="flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 hover:border-accent">
                          <EffectIcon effect={value} className="size-4 text-leaf" />
                          {value}
                        </Link>
                      ) : (
                        <span className="block rounded-full border bg-card px-3 py-1">{value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="mt-6 whitespace-pre-line">{product.description}</p>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related">
          <h2 id="related" className="mb-4 font-heading text-2xl">More in {product.category.name}</h2>
          <ProductGrid products={related} />
        </section>
      )}

      {guides.length > 0 && (
        <section aria-labelledby="guides">
          <h2 id="guides" className="mb-4 font-heading text-2xl">Guides to {product.category.name.toLowerCase()}</h2>
          <ArticleCards articles={guides} />
        </section>
      )}
    </div>
  );
}
