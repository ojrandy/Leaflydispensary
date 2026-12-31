import { cache } from "react";
import { arrangePage, type ShopParams, type StrainSlug } from "@/lib/catalog";
import { db } from "@/lib/db";
import type { StrainType } from "@/lib/product-fields";

const withCover = {
  images: { orderBy: { position: "asc" }, take: 1 },
  // Only needed to know whether a product is sold in sizes.
  variants: { select: { id: true }, take: 1 },
  reviews: { where: { status: "APPROVED" }, select: { rating: true } },
} as const;

/** A real reduction: a sale price that is below the normal price. */
const onSale = () => ({ salePrice: { lt: db.product.fields.price } });

// Empty categories are not shown to shoppers.
export const getCategories = cache(() =>
  db.category.findMany({
    where: { products: { some: { active: true } } },
    orderBy: { position: "asc" },
    include: { _count: { select: { products: { where: { active: true } } } } },
  }),
);

export const getCategory = cache((slug: string) => db.category.findUnique({ where: { slug } }));

export function getFeaturedProducts() {
  return db.product.findMany({
    where: { active: true, featured: true },
    orderBy: { createdAt: "desc" },
    take: 12,
    include: withCover,
  });
}

/** Each category with a few products and pictures, for the home page rails. */
export const getShowcase = cache(async () => {
  const categories = await getCategories();
  return Promise.all(
    categories.map(async (category) => ({
      ...category,
      products: await db.product.findMany({
        where: { active: true, categoryId: category.id },
        orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
        take: 10,
        include: withCover,
      }),
    })),
  );
});

export async function getBrandCount() {
  const groups = await db.product.groupBy({ by: ["brand"], where: { active: true, brand: { not: null } } });
  return groups.length;
}

export async function getTopBrands() {
  const groups = await db.product.groupBy({
    by: ["brand"],
    where: { active: true, brand: { not: null } },
    _count: { _all: true },
    orderBy: { _count: { brand: "desc" } },
    take: 12,
  });
  return groups.flatMap((g) => (g.brand ? [{ name: g.brand, count: g._count._all }] : []));
}

export function getNewProducts() {
  return db.product.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
    take: 8,
    include: withCover,
  });
}

export function getDeals() {
  return db.product.findMany({
    where: { active: true, ...onSale() },
    orderBy: { updatedAt: "desc" },
    take: 4,
    include: withCover,
  });
}

export function getRelatedProducts(product: { id: string; categoryId: string }) {
  return db.product.findMany({
    where: { active: true, categoryId: product.categoryId, id: { not: product.id } },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: 4,
    include: withCover,
  });
}

const toStrainType = (slug: StrainSlug) => slug.toUpperCase() as StrainType;

export async function getProducts(params: ShopParams) {
  const { q, category, strain, brand, effect, thc, deals } = params;
  const rows = await db.product.findMany({
    where: {
      active: true,
      ...(category && { category: { slug: category } }),
      ...(strain && { strainType: toStrainType(strain) }),
      ...(brand && { brand }),
      ...(effect && { effects: { has: effect } }),
      ...(thc && { thc: { gte: thc } }),
      ...(deals && onSale()),
      ...(q && {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { brand: { contains: q, mode: "insensitive" as const } },
          { description: { contains: q, mode: "insensitive" as const } },
        ],
      }),
    },
    orderBy: { createdAt: "desc" },
    select: { id: true, price: true, salePrice: true },
  });

  const { ids, ...paging } = arrangePage(rows, params);
  const found = await db.product.findMany({ where: { id: { in: ids } }, include: withCover });
  const byId = new Map(found.map((product) => [product.id, product]));
  return { products: ids.flatMap((id) => byId.get(id) ?? []), ...paging };
}

/** The brands and effects that exist, so no filter option leads nowhere by itself. */
export async function getFilterOptions() {
  const rows = await db.product.findMany({
    where: { active: true },
    select: { brand: true, effects: true },
  });
  const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));
  return {
    brands: unique(rows.flatMap((row) => row.brand ?? [])),
    effects: unique(rows.flatMap((row) => row.effects)),
  };
}

export const getProduct = cache((slug: string) =>
  db.product.findFirst({
    where: { slug, active: true },
    include: {
      category: true,
      images: { orderBy: { position: "asc" } },
      variants: { orderBy: { position: "asc" } },
      reviews: { where: { status: "APPROVED" }, orderBy: { createdAt: "desc" } },
    },
  }),
);
