import type { Metadata } from "next";
import Link from "next/link";
import { CategoryArt } from "@/components/art/category-art";
import { Breadcrumbs, PageHeader } from "@/components/content/page-header";
import { shopHref } from "@/lib/catalog";
import { getDirectory } from "@/server/content";

export const metadata: Metadata = {
  title: "Product directory",
  description: "Every product on the menu, listed by category.",
  alternates: { canonical: "/directory" },
};

export default async function DirectoryPage() {
  const categories = await getDirectory();

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        <Breadcrumbs trail={[{ label: "Product directory" }]} />
        <PageHeader title="Product directory" summary="Every product on the menu, listed by category." />
      </div>
      <nav aria-label="Jump to category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="rounded-full border bg-card px-4 py-2 text-sm font-semibold">{c.name}</a>
        ))}
      </nav>
      {categories.map((c) => (
        <section key={c.slug} id={c.slug} className="scroll-mt-40">
          <h2 className="flex items-center gap-3 font-heading text-2xl">
            <CategoryArt slug={c.slug} className="size-8" />
            <Link href={shopHref({ category: c.slug })} className="hover:underline">{c.name}</Link>
            <span className="text-sm text-muted-foreground">{c.products.length}</span>
          </h2>
          <ul className="mt-3 columns-1 gap-6 text-sm sm:columns-2 lg:columns-3">
            {c.products.map((p) => (
              <li key={p.slug} className="break-inside-avoid py-0.5">
                <Link href={`/product/${p.slug}`} prefetch={false} className="text-muted-foreground hover:text-primary hover:underline">{p.name}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
