import { describe, expect, it } from "vitest";
import { activeFilterCount, arrangePage, PAGE_SIZE, parseShopParams, shopHref } from "./catalog";

describe("parseShopParams", () => {
  it("falls back to safe defaults", () => {
    const result = parseShopParams({ sort: "toString", strain: "none", thc: "17", min: "-5", page: "0" });
    expect(result).toMatchObject({ sort: "newest", strain: "", thc: 0, min: null, page: 1 });
    expect(activeFilterCount(result)).toBe(0);
  });

  it("trims, limits and takes the first value", () => {
    const result = parseShopParams({ q: ["  a".padEnd(200, "a"), "b"], sort: "price-asc", strain: "Indica" });
    expect(result.q).toHaveLength(80);
    expect(result.sort).toBe("price-asc");
    expect(result.strain).toBe("indica");
  });
});

describe("shopHref", () => {
  it("omits empty and default values", () => {
    expect(shopHref({ sort: "newest", thc: 0, min: null, page: 1 })).toBe("/shop");
    expect(shopHref(parseShopParams({}))).toBe("/shop");
  });

  it("puts the category in the path and keeps a zero price bound", () => {
    expect(shopHref({ q: "a b", category: "c", min: 0 })).toBe("/shop/c?q=a+b&min=0");
  });
});

describe("arrangePage", () => {
  const rows = [
    { id: "a", price: 3000, salePrice: null },
    { id: "b", price: 5000, salePrice: 1000 },
    { id: "c", price: 2000, salePrice: null },
  ];
  const all = { min: null, max: null, sort: "newest", page: 1 } as const;

  it("uses the sale price for both range and order", () => {
    expect(arrangePage(rows, { ...all, max: 20 }).ids).toEqual(["b", "c"]);
    expect(arrangePage(rows, { ...all, sort: "price-asc" }).ids).toEqual(["b", "c", "a"]);
  });

  it("paginates and clamps a page past the end", () => {
    const many = Array.from({ length: PAGE_SIZE + 1 }, (_, i) => ({ id: String(i), price: 1, salePrice: null }));
    expect(arrangePage(many, { ...all, page: 99 })).toMatchObject({ page: 2, pages: 2, ids: [String(PAGE_SIZE)] });
  });
});
