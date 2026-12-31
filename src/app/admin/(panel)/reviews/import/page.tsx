import type { Metadata } from "next";
import Link from "next/link";
import { ReviewImportForm } from "@/components/admin/review-import-form";
import { PageHeader } from "@/components/admin/page-header";
import { cardClass } from "@/components/admin/styles";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Import reviews" };

export default async function ImportReviewsPage() {
  await requireAdmin();
  return (
    <div className="max-w-2xl space-y-5">
      <PageHeader title="Import reviews">
        <Link href="/admin/reviews" className="rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:bg-muted">
          Back to reviews
        </Link>
      </PageHeader>
      <section className={`${cardClass} space-y-3`}>
        <p className="text-sm text-muted-foreground">
          Choose the old site CSV to preview exact SKU matches against active products. Reviews are only saved after you confirm.
          Confirmed reviews are marked approved and use the original rating, name, title, body, and date. Uploading the same file again will not duplicate them.
        </p>
        <ReviewImportForm />
      </section>
    </div>
  );
}
