import { describe, expect, it } from "vitest";
import { formatMoney } from "./money";

describe("formatMoney", () => {
  it("formats cents", () => {
    expect(formatMoney(1250, "USD", "en-US")).toBe("$12.50");
  });

  it("handles currencies without decimals", () => {
    expect(formatMoney(5000, "XAF", "en-US")).toContain("5,000");
  });
});
