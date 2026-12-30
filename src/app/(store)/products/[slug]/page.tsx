import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductImage } from "@/components/ProductImage";
import styles from "@/components/catalog.module.css";
import { formatRange, getProduct } from "@/lib/registry-catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  return product ? { title: product.name, description: product.description } : { title: "Product not found" };
}

export default function ProductPage({ params }: Props) {
  return (
    <div className={styles.page}>
      <Suspense fallback={<p className={styles.muted}>Loading product…</p>}>
        <Details params={params} />
      </Suspense>
    </div>
  );
}

async function Details({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const facts: [string, string | null][] = [
    ["Producer", product.producer],
    ["Strain type", product.strainType],
    ["Size", product.size && (product.sizeEstimated ? `${product.size} (estimated)` : product.size)],
    ["Pack", product.packCount ? `${product.packCount} per pack` : null],
    ["Total THC", formatRange(product.thcMin, product.thcMax)],
    ["Total CBD", formatRange(product.cbdMin, product.cbdMax)],
    ["Last registered", product.lastRegistered],
  ];

  return (
    <>
      <nav className={styles.muted} aria-label="Breadcrumb">
        <Link href="/products">Products</Link> / <Link href={`/products?category=${product.categorySlug}`}>{product.category}</Link>
      </nav>
      <div className={styles.detail}>
        <ProductImage src={product.imageUrl} name={product.name} category={product.category} />
        <div>
          {product.brand && <p className={styles.muted}>{product.brand}</p>}
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <dl className={styles.facts}>
            {facts.map(([label, value]) => value && <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <p className={styles.links}>
            {product.labelUrl && <a href={product.labelUrl} target="_blank" rel="noreferrer">View label</a>}
            {product.labReportUrl && <a href={product.labReportUrl} target="_blank" rel="noreferrer">View lab report</a>}
          </p>
        </div>
      </div>
    </>
  );
}
