import { describe, expect, it } from "vitest";
import { addItem, MAX_QUANTITY, parseCart } from "./cart";
import { checkoutSchema, priceOrder } from "./checkout";
import { allow } from "./rate-limit";

const products = [{ id: "a", name: "A", price: 1000, stock: 3 }];

const valid = {
  customerName: "Test Person",
  phone: "+1 555 000 0000",
  email: "test@example.com",
  fulfilment: "PICKUP",
  items: [{ productId: "a", quantity: 1 }],
};

describe("priceOrder", () => {
  it("totals lines and delivery from database prices", () => {
    const order = priceOrder([{ productId: "a", quantity: 2 }], products, 500);
    expect(order).toMatchObject({ subtotal: 2000, deliveryFee: 500, total: 2500 });
  });

  it("counts duplicate lines together against stock", () => {
    const items = [{ productId: "a", quantity: 2 }, { productId: "a", quantity: 2 }];
    expect(() => priceOrder(items, products, 0)).toThrow("Not enough stock");
  });

  it("rejects unavailable products", () => {
    expect(() => priceOrder([{ productId: "x", quantity: 1 }], products, 0)).toThrow("no longer available");
  });
});

describe("checkoutSchema", () => {
  it("accepts a pickup order without an address", () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
  });

  it.each([
    { fulfilment: "DELIVERY" },
    { email: "nope" },
    { phone: "abc" },
    { items: [] },
    { items: [{ productId: "a", quantity: -1 }] },
    { items: [{ productId: "a", quantity: 1.5 }] },
  ])("rejects %o", (change) => {
    expect(checkoutSchema.safeParse({ ...valid, ...change }).success).toBe(false);
  });
});

describe("cart", () => {
  it("ignores corrupt storage", () => {
    expect(parseCart("{oops")).toEqual([]);
    expect(parseCart('[null,{"productId":1}]')).toEqual([]);
  });

  it("keeps a separate line for each size", () => {
    const items = addItem(addItem([], "a", 1, "s"), "a", 1, "l");
    expect(items).toHaveLength(2);
    expect(addItem(items, "a", 1, "s")[0].quantity).toBe(2);
  });

  it("caps quantity", () => {
    expect(addItem([{ productId: "a", quantity: MAX_QUANTITY }], "a")[0].quantity).toBe(MAX_QUANTITY);
  });
});

describe("allow", () => {
  it("blocks over the limit until the window passes", () => {
    expect(allow("k", 1, 100, 0)).toBe(true);
    expect(allow("k", 1, 100, 50)).toBe(false);
    expect(allow("k", 1, 100, 200)).toBe(true);
  });
});
