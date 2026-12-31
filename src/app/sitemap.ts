import type { MetadataRoute } from "next";
import { articles } from "@/content/blog";
import { pages } from "@/content/pages";
import { shopHref } from "@/lib/catalog";
import { db } from "@/lib/db";
import { getCategories } from "@/server/catalog";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.AUTH_URL ?? "http://localhost:3000";
  const [categories, products] = await Promise.all([
    getCategories(),
    db.product.findMany({ where: { active: true }, select: { slug: true, updatedAt: true } }),
  ]);
  const paths = [
    "/", "/shop", "/about", "/contact", "/faq", "/blog", "/directory",
    ...Object.keys(pages).map((slug) => `/${slug}`),
    ...articles.map((article) => `/blog/${article.slug}`),
  ];

  return [
    ...[...paths, ...categories.map((c) => shopHref({ category: c.slug }))].map((path) => ({
      url: new URL(path, base).toString(),
    })),
    ...products.map((p) => ({
      url: new URL(`/product/${p.slug}`, base).toString(),
      lastModified: p.updatedAt,
    })),
  ];
}
