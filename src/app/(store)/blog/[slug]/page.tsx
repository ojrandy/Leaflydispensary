import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCards } from "@/components/content/article-card";
import { Cover } from "@/components/content/cover";
import { Breadcrumbs } from "@/components/content/page-header";
import { ProductGrid } from "@/components/store/product-grid";
import { store } from "@/config/store";
import { articles, getArticle, topics } from "@/content/blog";
import { photos } from "@/content/blog/photos";
import { shopHref } from "@/lib/catalog";
import { headingId, RichText } from "@/lib/rich-text";
import { getArticlePictures } from "@/server/article-media";
import { getArticleProducts } from "@/server/content";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.excerpt },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const topic = topics[article.topic];
  const photo = photos[article.slug];
  const siblings = articles.filter((a) => a.topic === article.topic);
  const at = siblings.findIndex((a) => a.slug === article.slug);
  const more = [1, 2, 3].map((step) => siblings[(at + step) % siblings.length]);
  // Each article starts at a different point, so together they reach many products.
  const products = await getArticleProducts(topic.categories, articles.indexOf(article));
  const { cover, inline } = await getArticlePictures(article);
  // The second picture goes before the second section.
  const sections = article.body.split(/\n\n(?=## )/);
  const opening = sections.slice(0, 2).join("\n\n");
  const rest = sections.slice(2).join("\n\n");
  const headings = sections.flatMap((s) => (s.startsWith("## ") ? [s.split("\n")[0].slice(3)] : []));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Organization", name: store.name },
  };

  return (
    <div className="space-y-12">
      <article className="mx-auto max-w-3xl space-y-5">
        <Breadcrumbs trail={[{ href: "/blog", label: "Blog" }, { href: `/blog?topic=${article.topic}`, label: topic.name }, { label: article.title }]} />
        <h1 className="font-heading text-3xl text-balance sm:text-5xl">{article.title}</h1>
        <p className="text-lg text-muted-foreground">{article.excerpt}</p>
        <p className="text-sm text-muted-foreground">By {store.name} · {article.minutes} min read</p>
        <figure>
          <Cover picture={cover} eager className="aspect-video rounded-3xl" />
          <figcaption className="mt-1 text-right text-xs text-muted-foreground">
            Photo: <a href={photo.source} rel="noopener noreferrer" target="_blank" className="underline">{photo.creator}</a>, {photo.licence}
          </figcaption>
        </figure>
        <nav aria-label="In this article" className="rounded-2xl bg-card p-4 text-sm shadow-card ring-1 ring-black/5">
          <p className="font-semibold">In this article</p>
          <ul className="mt-2 space-y-1">
            {headings.map((h) => (
              <li key={h}><a href={`#${headingId(h)}`} className="text-leaf underline underline-offset-2">{h}</a></li>
            ))}
          </ul>
        </nav>
        <RichText body={opening} />
        <figure className="mx-auto max-w-md overflow-hidden rounded-3xl bg-card shadow-card ring-1 ring-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={inline.src} alt={inline.alt} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
          <figcaption className="p-3 text-sm">
            {inline.href ? (
              <>On the menu: <Link href={inline.href} className="font-medium text-leaf underline">{inline.alt}</Link></>
            ) : (
              inline.alt
            )}
          </figcaption>
        </figure>
        {rest && <RichText body={rest} />}
        <p className="rounded-xl bg-cream p-4 text-sm">
          General information for adults {store.minimumAge}+, not medical or legal advice. See{" "}
          <Link href="/responsible-use" className="underline">responsible use</Link>.
        </p>
        {topic.categories.length > 0 && (
          <p className="flex flex-wrap gap-3">
            {topic.categories.map((c) => (
              <Link key={c} href={shopHref({ category: c })} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                Shop {c}
              </Link>
            ))}
          </p>
        )}
      </article>

      {products.length > 0 && (
        <section aria-labelledby="products">
          <h2 id="products" className="mb-4 font-heading text-2xl">From the menu</h2>
          <ProductGrid products={products} />
        </section>
      )}

      <section aria-labelledby="more">
        <h2 id="more" className="mb-4 font-heading text-2xl">Keep reading</h2>
        <ArticleCards articles={more} />
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
