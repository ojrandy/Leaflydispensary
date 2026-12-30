import { describe, expect, it } from "vitest";
import { parseCsv, toCsv } from "./csv";
import { priceOrder } from "./checkout";
import { parseProducts, productsToCsv, type ExportProduct } from "./product-import";

const header = "sku,name,category,price,stock,sale_price,thc,images";
const parse = (...lines: string[]) => {
  const result = parseProducts([header, ...lines].join("\n"), "USD");
  if (!result.ok) throw new Error(result.message);
  return result;
};

describe("csv", () => {
  it("handles quotes, commas, line breaks and a byte order mark", () => {
    expect(parseCsv('\uFEFFa,b\r\n"x, ""y""","line\nbreak"\r\n,\r\n')).toEqual([
      ["a", "b"],
      ['x, "y"', "line\nbreak"],
    ]);
    expect(() => parseCsv('a\n"open')).toThrow();
  });

  it("disarms spreadsheet formulas", () => {
    expect(toCsv([["=1+1", "@x", "safe"]])).toBe("'=1+1,'@x,safe");
  });
});

describe("product import", () => {
  it("converts prices without floating point", () => {
    const { rows } = parse("A,One,Flower,19.99,3,0.29,,A.JPG; b.png");
    expect(rows[0]).toMatchObject({ price: 1999, salePrice: 29, thc: null, imageFiles: ["a.jpg", "b.png"] });
  });

  it("leaves fields alone when the column is missing", () => {
    expect(parse("A,One,Flower,1,3").rows[0]).not.toHaveProperty("brand");
  });

  it("rejects bad rows with a reason and keeps the good ones", () => {
    const { rows, rejected } = parse(
      "A,One,Flower,10,1",
      "A,Copy,Flower,10,1",
      ",No sku,Flower,10,1",
      "B,Two,Flower,1.999,1",
      "C,Three,Flower,10,-1",
      "D,Four,Flower,10,1,10",
      "E,Five,Flower,10,1,,101",
      "F,Six,Flower,10,1,,,https://example.com/a.jpg",
      "G,Seven,Flower,10,1,,,../a.jpg",
    );
    expect(rows.map((r) => r.sku)).toEqual(["A"]);
    expect(rejected.map((r) => r.line)).toEqual([3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("refuses a file without the required columns", () => {
    expect(parseProducts("name,price\nOne,1", "USD").ok).toBe(false);
  });

  it("imports what it exports", () => {
    const product: ExportProduct = {
      sku: "A", name: "=One", category: { name: "Flower" }, brand: "B, Co", strainType: "HYBRID",
      thc: 21.5, cbd: null, unit: "3.5 g", price: 3500, salePrice: 3000, stock: 4,
      effects: ["calm", "happy"], flavours: [], featured: true, active: false,
      imageFiles: ["a.webp"], description: 'Says "hi"\nthen more',
    };
    const result = parseProducts(productsToCsv([product], "USD"), "USD");
    expect(result).toMatchObject({ ok: true, rejected: [] });
    if (result.ok) expect(result.rows[0]).toMatchObject({ ...product, category: "Flower" });
  });
});

describe("sale price", () => {
  const items = [{ productId: "p", quantity: 2 }];
  const product = { id: "p", name: "P", price: 1000, stock: 5 };

  it("is charged when lower than the price", () => {
    expect(priceOrder(items, [{ ...product, salePrice: 800 }], 0).total).toBe(1600);
  });

  it("is ignored when not lower", () => {
    expect(priceOrder(items, [{ ...product, salePrice: 1200 }], 0).total).toBe(2000);
  });
});
