import { cache } from "react";
import type { Sort } from "@/lib/catalog";
import { db } from "@/lib/db";

const withCover = {
  images: { orderBy: { position: "asc" }, take: 1 },
} as const;

const orderBy = {
  newest: { createdAt: "desc" },
  "price-asc": { price: "asc" },
  "price-desc": { price: "desc" },
} as const;

export function getCategories() {
  return db.category.findMany({ orderBy: { position: "asc" } });
}

export function getFeaturedProducts() {
  return db.product.findMany({
    where: { active: true, featured: true },
    orderBy: { createdAt: "desc" },
    take: 8,
    include: withCover,
  });
}

export function getProducts({ q, category, sort }: { q: string; category: string; sort: Sort }) {
  return db.product.findMany({
    where: {
      active: true,
      ...(category && { category: { slug: category } }),
      ...(q && {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { description: { contains: q, mode: "insensitive" as const } },
        ],
      }),
    },
    orderBy: orderBy[sort],
    include: withCover,
  });
}

export const getProduct = cache((slug: string) =>
  db.product.findFirst({
    where: { slug, active: true },
    include: { category: true, images: { orderBy: { position: "asc" } } },
  }),
);
