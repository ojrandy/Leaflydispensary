import { cache } from "react";
import { articles, topics, type Article } from "@/content/blog";
import { photos } from "@/content/blog/photos";
import { db } from "@/lib/db";

export type Picture = { src: string; alt: string; href?: string };

// For articles that are not about one kind of product.
const scenes: Picture[] = [
  { src: "/photos/greenhouse.jpg", alt: "Plants growing in a greenhouse" },
  { src: "/photos/sunlit-leaf.jpg", alt: "A leaf lit by the sun" },
  { src: "/photos/bud.jpg", alt: "Close view of a cannabis bud" },
  { src: "/photos/canopy.jpg", alt: "A canopy of green leaves" },
  { src: "/photos/seedling.jpg", alt: "Young leaves on a plant" },
  { src: "/photos/garden.jpg", alt: "Plants in a garden" },
  { src: "/photos/dew.jpg", alt: "Dew on a leaf" },
];

/** Product photos by category, so each picture shows the thing being discussed. */
const getPools = cache(async () => {
  const slugs = [...new Set([...Object.values(topics).flatMap((t) => t.categories), "flower"])];
  const entries = await Promise.all(
    slugs.map(async (slug) => {
      const products = await db.product.findMany({
        where: { active: true, category: { slug }, images: { some: {} } },
        orderBy: { slug: "asc" },
        take: 40,
        select: { slug: true, name: true, images: { orderBy: { position: "asc" }, take: 1 } },
      });
      const pictures: Picture[] = products.map((p) => ({
        src: `/uploads/${p.images[0].path}`,
        alt: p.name,
        href: `/product/${p.slug}`,
      }));
      return [slug, pictures] as const;
    }),
  );
  return new Map(entries);
});

/** The article's own cover photo, and a picture of something on the menu to go inside it. */
export async function getArticlePictures(article: Article) {
  const pools = await getPools();
  const siblings = articles.filter((a) => a.topic === article.topic);
  const at = siblings.findIndex((a) => a.slug === article.slug);
  const categories: readonly string[] =
    article.topic === "strains" ? ["flower"] : topics[article.topic].categories;
  const pool = categories.flatMap((c) => pools.get(c) ?? []);

  const cover: Picture = { src: `/photos/blog/${article.slug}.webp`, alt: photos[article.slug].alt };
  // Spread the picks, so neighbouring articles do not look alike.
  const inline = pool.length ? pool[(at * 7) % pool.length] : scenes[at % scenes.length];
  return { cover, inline };
}
