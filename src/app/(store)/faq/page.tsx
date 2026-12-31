import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Breadcrumbs, PageHeader } from "@/components/content/page-header";
import { faqs } from "@/content/pages";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers about ordering, payment, delivery and products.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="bands">
      <div className="space-y-6">
      <Breadcrumbs trail={[{ label: "FAQ" }]} />
      <PageHeader title="Frequently asked questions" summary="Ordering, payment, delivery and products." />
      </div>
      <div>
      <div className="mx-auto max-w-3xl space-y-8">
        {faqs.map(({ group, items }) => (
          <section key={group}>
            <h2 className="font-heading text-2xl">{group}</h2>
            <div className="mt-3 space-y-3">
              {items.map(([q, a]) => (
                <details key={q} className="group rounded-2xl bg-card px-5 shadow-card ring-1 ring-black/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <Plus className="size-5 shrink-0 text-leaf transition-transform group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="pb-4 text-muted-foreground">{a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <p>Still stuck? <Link href="/contact" className="font-medium text-leaf underline">Contact us</Link>.</p>
      </div>
      </div>
    </div>
  );
}
