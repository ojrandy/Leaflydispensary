import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/admin/page-header";
import { cardClass } from "@/components/admin/styles";
import { Stars } from "@/components/store/stars";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/db";
import { moderateReview } from "@/server/reviews";
import { requireAdmin } from "@/server/session";

export const metadata: Metadata = { title: "Reviews" };

const labels = { PENDING: "Waiting for you", APPROVED: "Showing", REJECTED: "Hidden" };

export default async function ReviewsPage() {
  await requireAdmin();
  const [reviews, waiting] = await Promise.all([
    db.review.findMany({
      // Waiting ones come first: the enum is ordered PENDING, APPROVED, REJECTED.
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      take: 200,
      include: { product: { select: { name: true, slug: true } }, order: { select: { id: true, number: true } } },
    }),
    db.review.count({ where: { status: "PENDING" } }),
  ]);

  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader title="Reviews" description={`${waiting} waiting for approval`}>
        <Link href="/admin/reviews/import" className="rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:bg-muted">Import old site reviews</Link>
      </PageHeader>
      <p className="text-sm text-muted-foreground">
        Hide spam, abuse or private details, not a low rating: customers must be able to trust what they read.
      </p>
      {reviews.length === 0 && <p>No reviews yet. Anyone can write one on a product page, and buyers are invited by email.</p>}
      <ul className="space-y-3">
        {reviews.map((review) => (
          <li key={review.id} className={cardClass}>
            <p className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <Stars rating={review.rating} />
              <span className="font-medium">{labels[review.status]}</span>
            </p>
            <Link href={`/product/${review.product.slug}`} className="mt-2 block font-semibold underline">
              {review.product.name}
            </Link>
            <p className="text-sm text-muted-foreground">
              {review.name} ·{" "}
              {review.order ? (
                <Link href={`/admin/orders/${review.order.id}`} className="underline">order {review.order.number}</Link>
              ) : (
                "visitor, no order"
              )}
              {" · "}{review.createdAt.toLocaleDateString("en-GB")}
            </p>
            {review.comment && <p className="mt-2 break-words whitespace-pre-line">{review.comment}</p>}
            <div className="mt-3 flex gap-2">
              {(["APPROVED", "REJECTED"] as const)
                .filter((status) => status !== review.status)
                .map((status) => (
                  <form key={status} action={moderateReview}>
                    <input type="hidden" name="id" value={review.id} />
                    <input type="hidden" name="status" value={status} />
                    <Button type="submit" variant={status === "APPROVED" ? "default" : "destructive"} className="h-11 px-4">
                      {status === "APPROVED" ? "Show" : "Hide"}
                    </Button>
                  </form>
                ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
