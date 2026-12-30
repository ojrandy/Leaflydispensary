import type { MetadataRoute } from "next";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.AUTH_URL ?? "http://localhost:3000";
  const products = await db.product.findMany({
    where: { active: true },
    select: { slug: true, updatedAt: true },
  });

  return [
    ...["/", "/shop", "/about", "/contact", "/privacy", "/terms"].map((path) => ({
      url: new URL(path, base).toString(),
    })),
    ...products.map((p) => ({
      url: new URL(`/product/${p.slug}`, base).toString(),
      lastModified: p.updatedAt,
    })),
  ];
}
