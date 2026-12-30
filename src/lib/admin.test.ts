import { describe, expect, it } from "vitest";
import { imageExtension, nextStatuses, parsePrice, priceToInput, slugify, uploadName } from "./admin";

describe("admin helpers", () => {
  it("converts prices to the smallest unit", () => {
    expect(parsePrice("12.5", "USD")).toBe(1250);
    expect(parsePrice("0.07", "USD")).toBe(7);
    expect(parsePrice("2500", "XAF")).toBe(2500);
    expect(priceToInput(1250, "USD")).toBe("12.50");
  });

  it("rejects bad prices", () => {
    for (const bad of ["", "-1", "1,50", "1.999", "abc", "1e3"]) {
      expect(parsePrice(bad, "USD")).toBeNull();
    }
  });

  it("builds safe slugs", () => {
    expect(slugify("  Crème & Co. #1 ")).toBe("creme-co-1");
  });

  it("keeps finished orders final", () => {
    expect(nextStatuses.CANCELLED).toEqual([]);
    expect(nextStatuses.COMPLETED).toEqual([]);
  });

  it("checks file content, not names", () => {
    expect(imageExtension(new Uint8Array([0xff, 0xd8, 0xff, 0]))).toBe("jpg");
    expect(imageExtension(new TextEncoder().encode("<svg onload=x>"))).toBeNull();
    expect(uploadName.test("../.env")).toBe(false);
  });
});
