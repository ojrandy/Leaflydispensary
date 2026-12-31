import Link from "next/link";
import { Cover } from "@/components/content/cover";
import { topics, type Article } from "@/content/blog";
import { getArticlePictures } from "@/server/article-media";

export async function ArticleCards({ articles, headingLevel: Heading = "h3" }: { articles: Article[]; headingLevel?: "h2" | "h3" }) {
  const covers = await Promise.all(articles.map(async (a) => (await getArticlePictures(a)).cover));

  const columns = articles.length % 3 === 0 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <ul className={`grid gap-4 ${columns}`}>
      {articles.map((article, i) => (
        <li key={article.slug}>
          <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-card ring-1 ring-black/5 transition-transform duration-300 ease-out-soft hover:-translate-y-1">
            <Cover picture={covers[i]} className="aspect-video" />
            <div className="flex flex-1 flex-col p-4">
              <p className="text-xs font-semibold tracking-wide text-leaf uppercase">{topics[article.topic].name}</p>
              <Heading className="mt-1 font-heading text-lg leading-snug">
                <Link href={`/blog/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline">
                  {article.title}
                </Link>
              </Heading>
              <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
              <p className="mt-auto pt-3 text-xs text-muted-foreground">{article.minutes} min read</p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
