import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { ImageUpload, ImportForm } from "@/components/admin/import-form";
import { cardClass } from "@/components/admin/styles";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Import products" };

export default async function ImportPage() {
  await requireAdmin();

  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Import products">
        <Link href="/admin/products/export" prefetch={false} className="rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:bg-muted">
          Export current products
        </Link>
      </PageHeader>

      <section className={`${cardClass} space-y-3`}>
        <h2 className="font-bold">1. Product file (CSV)</h2>
        <p className="text-sm text-muted-foreground">
          Required columns: sku, name, category, price, stock. Products are matched by SKU, so
          importing again updates them. Stock is replaced by the number in the file.
        </p>
        <ImportForm />
      </section>

      <section className={`${cardClass} space-y-3`}>
        <h2 className="font-bold">2. Pictures</h2>
        <p className="text-sm text-muted-foreground">
          Import the file first. Then choose the pictures named in its images column.
        </p>
        <ImageUpload />
      </section>
    </div>
  );
}
