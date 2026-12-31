import Link from "next/link";
import { ProductPhoto } from "@/components/store/product-photo";
import { QuickAdd } from "@/components/store/quick-add";
import { Stars } from "@/components/store/stars";
import { formatMoney } from "@/lib/money";
import { currentPrice } from "@/lib/pricing";
import { strainTypes, type StrainType } from "@/lib/product-fields";
import { ratingSummary } from "@/lib/reviews";

export type CardProduct = {
  id: string;
  slug: string;
  name: string;
  price: number;
  salePrice: number | null;
  brand: string | null;
  unit: string | null;
  strainType: StrainType;
  thc: number | null;
  stock: number;
  images: { path: string; alt: string }[];
  /** Present when the product is sold in sizes. */
  variants?: { id: string }[];
  /** Approved reviews only. */
  reviews?: { rating: number }[];
};

const strainColours = { INDICA: "bg-indica", SATIVA: "bg-sativa", HYBRID: "bg-hybrid", NONE: "" };

export function ProductCard({ product }: { product: CardProduct }) {
  const hasSizes = (product.variants?.length ?? 0) > 0;
  const price = hasSizes ? product.price : currentPrice(product);
  const rating = ratingSummary(product.reviews ?? []);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-black/5 transition-[transform,box-shadow] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-raised">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-600 ease-out-soft group-hover:scale-105">
          <ProductPhoto image={product.images[0]} />
        </div>
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1 text-xs font-semibold">
          {price < product.price && (
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-accent-foreground">
              {Math.round((1 - price / product.price) * 100)}% off
            </span>
          )}
          {product.strainType !== "NONE" && (
            <span className={`rounded-full px-2.5 py-0.5 text-white ${strainColours[product.strainType]}`}>
              {strainTypes[product.strainType]}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <p className="truncate text-xs tracking-wide text-muted-foreground uppercase">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 leading-snug font-semibold">
          {/* The whole card is clickable through this link. */}
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        {rating && (
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Stars rating={rating.average} className="size-3.5" />
            <span aria-hidden>{rating.average}</span>
            <span>({rating.count}<span className="sr-only"> reviews</span>)</span>
          </p>
        )}
        <p className="mt-2 flex flex-wrap gap-1 text-xs">
          {product.thc !== null && <span className="rounded-md bg-cream px-1.5 py-0.5 font-medium">THC {product.thc}%</span>}
          {product.unit && <span className="rounded-md bg-cream px-1.5 py-0.5">{product.unit}</span>}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <p className="text-lg leading-tight font-bold text-primary">
            {hasSizes && <span className="block text-xs font-normal text-muted-foreground">From</span>}
            {formatMoney(price)}
            {price < product.price && (
              <s className="block text-xs font-normal text-muted-foreground">
                <span className="sr-only">Was </span>
                {formatMoney(product.price)}
              </s>
            )}
          </p>
          {product.stock > 0 ? (
            <div className="relative z-10">
              {hasSizes ? (
                <Link
                  href={`/product/${product.slug}`}
                  className="inline-flex h-11 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Choose size
                </Link>
              ) : (
                <QuickAdd productId={product.id} name={product.name} />
              )}
            </div>
          ) : (
            <p className="text-sm text-destructive">Sold out</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  className = "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",
}: {
  products: CardProduct[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
