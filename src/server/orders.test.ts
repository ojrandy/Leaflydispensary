import { afterEach, describe, expect, it, vi } from "vitest";
import { createOrder } from "./orders";

const { tx } = vi.hoisted(() => ({
  tx: {
    product: { findMany: vi.fn(), updateMany: vi.fn() },
    productVariant: { updateMany: vi.fn() },
    order: { findMany: vi.fn(), create: vi.fn() },
    paymentMethod: { findMany: vi.fn() },
  },
}));
vi.mock("@/lib/db", () => ({ db: { $transaction: (run: (t: typeof tx) => unknown) => run(tx) } }));

async function order(date: string, pastPhone: string, code = "") {
  vi.useFakeTimers({ now: new Date(date) });
  tx.product.findMany.mockResolvedValue([{ id: "a", name: "A", price: 10_000, stock: 5 }]);
  tx.product.updateMany.mockResolvedValue({ count: 1 });
  tx.order.findMany.mockResolvedValue([{ phone: pastPhone, subtotal: 120_000, discount: 10_000 }]);
  tx.paymentMethod.findMany.mockResolvedValue([]);
  tx.order.create.mockImplementation(({ data }) => data);
  return createOrder({
    customerName: "Test Person",
    phone: "+1 555 000 0000",
    email: "test@example.com",
    fulfilment: "PICKUP",
    address: "",
    note: "",
    code,
    paymentMethodId: "",
    paymentOther: "",
    items: [{ productId: "a", quantity: 1 }],
  });
}

afterEach(() => vi.useRealTimers());

describe("createOrder discounts", () => {
  it("takes 30% off during the holiday offer", async () => {
    expect(await order("2027-01-15T12:00:00Z", "+1 555 000 0000")).toMatchObject({ discount: 3000, total: 7000 });
  });

  it("gives a returning customer 25% afterwards, matching the phone by digits", async () => {
    expect(await order("2027-02-15T12:00:00Z", "1-555-000-0000")).toMatchObject({ discount: 2500, total: 7500 });
    expect(tx.order.findMany.mock.lastCall?.[0].where.status).toBe("COMPLETED");
  });

  it("does not give it when only the email matches", async () => {
    expect(await order("2027-02-15T12:00:00Z", "+1 555 999 9999")).toMatchObject({ discount: 0, total: 10_000 });
  });
});
