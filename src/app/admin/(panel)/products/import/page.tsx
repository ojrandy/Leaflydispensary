import type { Metadata } from "next";
import Link from "next/link";
import { ImageUpload, ImportForm } from "@/components/admin/import-form";
import { cardClass } from "@/components/admin/styles";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Import products" };

export default async function ImportPage() {
  await requireAdmin();

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-heading text-2xl">Import products</h1>
        <Link href="/admin/products/export" prefetch={false} className="underline">
          Export current products
        </Link>
      </div>

      <section className={`${cardClass} space-y-3`}>
        <h2 className="font-heading text-xl">1. Product file (CSV)</h2>
        <p className="text-sm text-muted-foreground">
          Required columns: sku, name, category, price, stock. Products are matched by SKU, so
          importing again updates them. Stock is replaced by the number in the file.
        </p>
        <ImportForm />
      </section>

      <section className={`${cardClass} space-y-3`}>
        <h2 className="font-heading text-xl">2. Pictures</h2>
        <p className="text-sm text-muted-foreground">
          Import the file first. Then choose the pictures named in its images column.
        </p>
        <ImageUpload />
      </section>
    </div>
  );
}
