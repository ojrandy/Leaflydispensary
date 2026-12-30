import { describe, expect, it } from "vitest";
import { parseShopParams, shopHref } from "./catalog";

describe("parseShopParams", () => {
  it("falls back to safe defaults", () => {
    expect(parseShopParams({ sort: "toString" })).toEqual({ q: "", category: "", sort: "newest" });
  });

  it("trims, limits and takes the first value", () => {
    const result = parseShopParams({ q: ["  a".padEnd(200, "a"), "b"], sort: "price-asc" });
    expect(result.q).toHaveLength(80);
    expect(result.sort).toBe("price-asc");
  });
});

describe("shopHref", () => {
  it("omits empty and default values", () => {
    expect(shopHref({ sort: "newest" })).toBe("/shop");
    expect(shopHref({ q: "a b", category: "c" })).toBe("/shop?q=a+b&category=c");
  });
});
