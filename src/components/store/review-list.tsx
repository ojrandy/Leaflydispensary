import { Star } from "lucide-react";
import { ReviewForm } from "@/components/store/review-form";
import { Stars } from "@/components/store/stars";
import { ratingSummary } from "@/lib/reviews";

type Review = { id: string; rating: number; name: string; comment: string; createdAt: Date };

const SHOWN = 6;
const LONG = 180;

function Card({ review }: { review: Review }) {
  const long = review.comment.length > LONG;
  return (
    <li className="rounded-xl border bg-card p-4 sm:p-5">
      <p className="flex items-center justify-between gap-3 text-sm">
        <Stars rating={review.rating} />
        <time dateTime={review.createdAt.toISOString()} className="text-muted-foreground">
          {review.createdAt.toLocaleDateString("en-US", { dateStyle: "long" })}
        </time>
      </p>
      <p className="mt-2 font-medium">{review.name}</p>
      {review.comment && (
        // A checkbox lifts the line limit, so the card needs no client code.
        <div className="mt-3 border-t pt-3">
          {long && <input type="checkbox" id={`more-${review.id}`} className="peer sr-only" />}
          <p className={`break-words whitespace-pre-line ${long ? "line-clamp-4 peer-checked:line-clamp-none" : ""}`}>
            {review.comment}
          </p>
          {long && (
            <label
              htmlFor={`more-${review.id}`}
              className="mt-2 inline-block cursor-pointer text-sm font-semibold underline peer-checked:hidden peer-focus-visible:outline-2"
            >
              show more
            </label>
          )}
        </div>
      )}
    </li>
  );
}

/** The average and how the stars are spread, a form anyone can use, then the newest reviews. */
export function ReviewList({ productId, productName, reviews }: { productId: string; productName: string; reviews: Review[] }) {
  const summary = ratingSummary(reviews);
  const more = reviews.slice(SHOWN);

  return (
    <section id="reviews" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-2xl">
        <h2 id="reviews-title" className="font-heading text-2xl">Ratings and reviews of {productName}</h2>
        {summary ? (
          <>
          <p className="mt-3 flex items-center gap-2">
            <span className="text-2xl font-semibold">{summary.average.toFixed(1)}</span>
            <Star aria-hidden className="size-6 fill-current text-accent" />
            <span className="text-muted-foreground">
              ({summary.count} {summary.count === 1 ? "review" : "reviews"})
            </span>
          </p>

          <ul aria-label="Reviews by star rating" className="mt-4 space-y-1.5 text-sm">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = reviews.filter((review) => review.rating === stars).length;
              return (
                <li key={stars} className="flex items-center gap-3">
                  <span className="w-12 shrink-0">{stars} {stars === 1 ? "star" : "stars"}</span>
                  <span aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${(count / reviews.length) * 100}%` }} />
                  </span>
                  <span className="w-8 shrink-0 text-right text-muted-foreground">{count}</span>
                </li>
              );
            })}
          </ul>
          </>
        ) : (
          <p className="mt-3 text-muted-foreground">No reviews yet. Be the first to write one.</p>
        )}

        <details className="group mt-4">
          <summary className="cursor-pointer list-none rounded-full border-2 border-primary px-4 py-3 text-center text-sm font-semibold">
            Write a review
          </summary>
          <div className="mt-3 rounded-xl border bg-card p-4 sm:p-5">
            <ReviewForm productId={productId} name={productName} />
          </div>
        </details>

        <ul className="mt-6 space-y-3">
          {reviews.slice(0, SHOWN).map((review) => <Card key={review.id} review={review} />)}
        </ul>
        {more.length > 0 && (
          <details className="group mt-3">
            <summary className="cursor-pointer list-none rounded-full border bg-card px-4 py-3 text-center text-sm font-semibold group-open:hidden">
              Show {more.length} more
            </summary>
            <ul className="space-y-3">
              {more.map((review) => <Card key={review.id} review={review} />)}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}
