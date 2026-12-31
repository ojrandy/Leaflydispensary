import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCards } from "@/components/content/article-card";
import { Breadcrumbs, PageHeader } from "@/components/content/page-header";
import { articles, topics, type Topic } from "@/content/blog";

export const metadata: Metadata = {
  title: "Guides and blog",
  description: "Plain-language guides to flower, pre-rolls, vapes, edibles, concentrates and safe ordering.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  const { topic } = await searchParams;
  const active = typeof topic === "string" && Object.hasOwn(topics, topic) ? (topic as Topic) : null;
  const shown = active ? articles.filter((a) => a.topic === active) : articles;
  const chips = [{ key: "", name: "All" }, ...Object.entries(topics).map(([key, t]) => ({ key, name: t.name }))];

  return (
    <div className="bands">
      <div className="space-y-6">
      <Breadcrumbs trail={[{ label: "Blog" }]} />
      <PageHeader title="Guides and blog" summary={`${articles.length} plain-language articles to help you choose well and stay safe.`} />
      <nav aria-label="Topics" className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <Link
            key={chip.key}
            href={chip.key ? `/blog?topic=${chip.key}` : "/blog"}
            aria-current={(active ?? "") === chip.key ? "page" : undefined}
            className="rounded-full border bg-card px-4 py-2 text-sm font-semibold aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
          >
            {chip.name}
          </Link>
        ))}
      </nav>
      </div>
      <div>
        <ArticleCards articles={shown} headingLevel="h2" />
      </div>
    </div>
  );
}
