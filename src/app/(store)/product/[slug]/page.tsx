import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/store/add-to-cart";
import { ProductPhoto } from "@/components/store/product-photo";
import { shopHref } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";
import { getProduct } from "@/server/catalog";

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: product.name, description: product.description.slice(0, 160) } : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  return (
    <article className="grid gap-8 md:grid-cols-2">
      <div className="space-y-3">
        <ProductPhoto image={product.images[0]} />
        {product.images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {product.images.slice(1).map((image) => (
              <ProductPhoto key={image.id} image={image} />
            ))}
          </div>
        )}
      </div>
      <div>
        <Link href={shopHref({ category: product.category.slug })} className="text-sm text-muted-foreground underline">
          {product.category.name}
        </Link>
        <h1 className="mt-2 font-heading text-3xl">{product.name}</h1>
        <p className="mt-2 text-2xl font-semibold text-primary">{formatMoney(product.price)}</p>
        <p className={`mt-1 text-sm ${product.stock > 0 ? "text-muted-foreground" : "text-destructive"}`}>
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </p>
        {(product.thc !== null || product.cbd !== null) && (
          <dl className="mt-4 flex gap-6">
            {product.thc !== null && (
              <div><dt className="text-sm text-muted-foreground">THC</dt><dd>{product.thc}%</dd></div>
            )}
            {product.cbd !== null && (
              <div><dt className="text-sm text-muted-foreground">CBD</dt><dd>{product.cbd}%</dd></div>
            )}
          </dl>
        )}
        {product.stock > 0 && <AddToCart productId={product.id} />}
        <p className="mt-6 whitespace-pre-line">{product.description}</p>
      </div>
    </article>
  );
}
