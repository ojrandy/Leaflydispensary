import { Star } from "lucide-react";

/** Five stars filled to the rating. Read out as text, the icons are decoration. */
export function Stars({ rating, className = "size-4" }: { rating: number; className?: string }) {
  const row = (filled: boolean) =>
    [1, 2, 3, 4, 5].map((n) => <Star key={n} className={`${className} shrink-0 ${filled ? "fill-current" : ""}`} />);
  return (
    <span className="relative inline-flex text-accent">
      <span className="sr-only">{rating} out of 5 stars</span>
      <span aria-hidden className="inline-flex">{row(false)}</span>
      <span aria-hidden className="absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>
        {row(true)}
      </span>
    </span>
  );
}
