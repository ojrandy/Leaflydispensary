import { describe, expect, it } from "vitest";
import { bestDiscount } from "./discounts";

const during = new Date("2027-01-31T23:00:00-05:00");
const after = new Date("2027-02-01T00:00:00-05:00");

describe("bestDiscount", () => {
  it("applies the holiday offer through 31 January, without stacking", () => {
    expect(bestDiscount({ subtotal: 10_000, code: "welcome10", pastSpend: 200_000, now: during }))
      .toMatchObject({ percent: 30, amount: 3000 });
  });

  it("gives returning customers 25% from $1,000 of past spend", () => {
    expect(bestDiscount({ subtotal: 10_000, pastSpend: 100_000, now: after })?.amount).toBe(2500);
    expect(bestDiscount({ subtotal: 10_000, pastSpend: 99_999, now: after })).toBeNull();
  });

  it("accepts the code after the holiday and rejects others", () => {
    expect(bestDiscount({ subtotal: 999, code: " Welcome10 ", now: after })?.amount).toBe(100);
    expect(bestDiscount({ subtotal: 999, code: "FREE", now: after })).toBeNull();
  });
});
