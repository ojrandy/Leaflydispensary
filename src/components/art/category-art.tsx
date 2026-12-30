import { Leaf } from "@/components/art/leaf";

// Files in public/categories, drawn by scripts/make-category-art.mjs.
const drawn = new Set(["flower", "pre-rolls", "vapes", "edibles", "concentrates"]);

/** Categories the client adds later get the leaf. */
export function CategoryArt({ slug, className }: { slug: string; className?: string }) {
  if (!drawn.has(slug)) return <Leaf className={`text-[#5B8C4A] ${className}`} />;
  // A small local SVG gains nothing from the image optimiser.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/categories/${slug}.svg`} alt="" width={128} height={128} className={className} />;
}
