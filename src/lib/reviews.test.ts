import { describe, expect, it } from "vitest";
import { ratingSummary, reviewSchema } from "./reviews";

const valid = { number: "AB12", productId: "p1", rating: "4", name: " Sam " };

describe("ratingSummary", () => {
  it("is null without reviews", () => expect(ratingSummary([])).toBeNull());
  it("averages to one decimal", () => {
    expect(ratingSummary([{ rating: 5 }, { rating: 4 }, { rating: 4 }])).toEqual({ average: 4.3, count: 3 });
  });
});

describe("reviewSchema", () => {
  it("accepts a rating without a comment", () => {
    expect(reviewSchema.parse(valid)).toMatchObject({ rating: 4, name: "Sam", comment: "", key: "" });
  });
  it("accepts a visitor without an order", () => {
    expect(reviewSchema.parse({ productId: "p1", rating: "5", name: "Sam" }).number).toBe("");
  });
  it.each(["0", "6", "2.5", "", undefined])("rejects rating %s", (rating) => {
    expect(reviewSchema.safeParse({ ...valid, rating }).success).toBe(false);
  });
});
