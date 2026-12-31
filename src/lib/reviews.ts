import { z } from "zod";

export const MAX_COMMENT = 600;

export const reviewSchema = z.object({
  // Empty for a visitor who is not reviewing from an order.
  number: z.string().max(20).default(""),
  key: z.string().max(64).default(""),
  productId: z.string().min(1).max(40),
  rating: z.coerce.number({ error: "Choose a star rating" }).int().min(1, "Choose a star rating").max(5),
  name: z.string().trim().min(1, "Enter the name to show").max(40),
  comment: z.string().trim().max(MAX_COMMENT).default(""),
});

/** The average to one decimal place, or null when nobody has rated yet. */
export function ratingSummary(reviews: { rating: number }[]) {
  if (reviews.length === 0) return null;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return { average: Math.round((total / reviews.length) * 10) / 10, count: reviews.length };
}
