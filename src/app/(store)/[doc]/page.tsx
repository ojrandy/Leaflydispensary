import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, PageHeader } from "@/components/content/page-header";
import { pages, type DocPage, type PageSlug } from "@/content/pages";
import { headingId, RichText } from "@/lib/rich-text";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((doc) => ({ doc }));

const find = (slug: string): DocPage | undefined =>
  Object.hasOwn(pages, slug) ? pages[slug as PageSlug] : undefined;

export async function generateMetadata({ params }: PageProps<"/[doc]">): Promise<Metadata> {
  const { doc } = await params;
  const page = find(doc);
  return page ? { title: page.title, description: page.summary, alternates: { canonical: `/${doc}` } } : {};
}

export default async function InfoPage({ params }: PageProps<"/[doc]">) {
  const { doc } = await params;
  const page = find(doc);
  if (!page) notFound();
  const headings = page.body.split("\n").filter((l) => l.startsWith("## ")).map((l) => l.slice(3));

  return (
    <div className="space-y-6">
      <Breadcrumbs trail={[{ label: page.title }]} />
      <PageHeader title={page.title} summary={page.summary} />
      <div className="gap-10 md:grid md:grid-cols-[240px_1fr]">
        <aside className="mb-6 h-fit space-y-5 text-sm md:sticky md:top-40">
          <nav aria-label="On this page" className="rounded-2xl bg-card p-4 shadow-card ring-1 ring-black/5">
            <p className="font-semibold">On this page</p>
            <ul className="mt-2 space-y-1.5">
              {headings.map((h) => (
                <li key={h}><a href={`#${headingId(h)}`} className="text-muted-foreground hover:text-primary hover:underline">{h}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Other pages" className="rounded-2xl bg-cream p-4">
            <p className="font-semibold">Help and policies</p>
            <ul className="mt-2 space-y-1.5">
              {Object.entries(pages).map(([slug, other]) => (
                <li key={slug}>
                  <Link href={`/${slug}`} aria-current={slug === doc ? "page" : undefined} className="hover:underline aria-[current=page]:font-semibold">
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <article className="max-w-prose">
          {page.draft && (
            <p role="note" className="mb-4 rounded-xl border border-accent bg-accent/15 p-3 text-sm">
              <strong>Draft for approval.</strong> This text has not yet been approved by the business
              {page.legal && " or reviewed by a lawyer"}.
            </p>
          )}
          <p className="mb-4 text-sm text-muted-foreground">Last updated {page.updated}</p>
          <RichText body={page.body} />
        </article>
      </div>
    </div>
  );
}
