import { db } from "@/lib/db";

/** Four products for an article, stepped through the range by `seed`. */
export async function getArticleProducts(categories: readonly string[], seed: number) {
  const where = {
    active: true,
    ...(categories.length > 0 && { category: { slug: { in: [...categories] } } }),
  };
  const count = await db.product.count({ where });
  if (count === 0) return [];

  return db.product.findMany({
    where,
    orderBy: { slug: "asc" },
    skip: (seed * 17) % Math.max(1, count - 3),
    take: 4,
    include: { images: { orderBy: { position: "asc" }, take: 1 } },
  });
}

/** Every visible product, grouped by category, for the directory. */
export function getDirectory() {
  return db.category.findMany({
    where: { products: { some: { active: true } } },
    orderBy: { position: "asc" },
    select: {
      name: true,
      slug: true,
      products: { where: { active: true }, orderBy: { name: "asc" }, select: { slug: true, name: true } },
    },
  });
}
