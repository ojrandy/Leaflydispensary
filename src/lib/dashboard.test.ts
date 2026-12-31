import { describe, expect, it } from "vitest";
import {
  applyFilters,
  byCategory,
  change,
  isCollected,
  previous,
  priceBands,
  series,
  stageOf,
  totals,
  zoned,
  type OrderRow,
} from "./dashboard";

const order = (over: Partial<OrderRow>): OrderRow => ({
  id: "1",
  number: "A",
  status: "NEW",
  customer: "Sam",
  email: "sam@example.com",
  total: 1000,
  at: 0,
  day: 100,
  hour: 9,
  weekday: 0,
  paid: false,
  proof: false,
  firstOrder: false,
  items: [{ name: "Item", categoryId: "a", quantity: 1, amount: 1000 }],
  ...over,
});

describe("dashboard metrics", () => {
  it("reads the clock in the store's time zone", () => {
    // 03:00 UTC on Friday 1 January is still Thursday evening in New York.
    const at = zoned(new Date("2027-01-01T03:00:00Z"), "America/New_York");
    expect(at).toEqual({ day: Date.UTC(2026, 11, 31) / 86_400_000, hour: 22, weekday: 3 });
  });

  it("leaves cancelled orders out and counts only money in hand as collected", () => {
    const rows = [
      order({ status: "COMPLETED" }),
      order({ status: "CONFIRMED", paid: true, proof: true, total: 500 }),
      order({ status: "CONFIRMED", total: 300 }),
      order({ status: "CANCELLED", total: 9999 }),
    ];
    expect(totals(rows)).toMatchObject({ booked: 1800, collected: 1500, orders: 3, average: 600, customers: 1 });
    expect(isCollected({ status: "NEW", paid: true })).toBe(false);
  });

  it("tells apart the three kinds of new order", () => {
    expect(stageOf(order({ paid: true }))).toBe("awaiting");
    expect(stageOf(order({ paid: true, proof: true }))).toBe("proof");
    expect(stageOf(order({}))).toBe("new");
  });

  it("compares with the period of equal length just before", () => {
    expect(previous({ start: 100, end: 129 })).toEqual({ start: 70, end: 99 });
    expect(change(150, 100)).toBe(50);
    expect(change(5, 0)).toBeNull();
  });

  it("puts every order of the period into exactly one bucket", () => {
    const rows = [order({ day: 1 }), order({ day: 90 }), order({ day: 365 }), order({ day: 366 })];
    const { values, days } = series(rows, { start: 1, end: 365 }, "orders");
    expect(values).toHaveLength(12);
    expect(values.reduce((a, b) => a + b)).toBe(3);
    expect(days[0]).toBe(1);
  });

  it("filters by category and time slot, and folds small categories", () => {
    const rows = ["a", "b", "c"].map((id, i) =>
      order({ hour: i * 2, items: [{ name: id, categoryId: id, quantity: 1, amount: 300 - i * 100 }] }),
    );
    expect(applyFilters(rows, { category: "b" })).toHaveLength(1);
    expect(applyFilters(rows, { slot: { weekday: 0, block: 2 } })).toHaveLength(1);
    expect(byCategory(rows, [], 2).map((r) => [r.id, r.value])).toEqual([["a", 300], [null, 300]]);
  });

  it("bands live prices", () => {
    const product = { categoryId: "a", brand: null, stock: 1, active: true, hasImage: true };
    const { counts } = priceBands([
      { ...product, price: 4999 },
      { ...product, price: 5000 },
      { ...product, price: 50000 },
      { ...product, price: 6000, active: false },
    ]);
    expect(counts).toEqual([1, 1, 0, 0, 0, 0, 1]);
  });
});
