import { randomBytes } from "node:crypto";
import { store } from "@/config/store";
import { OrderError, priceOrder, type Checkout } from "@/lib/checkout";
import { db } from "@/lib/db";

/** Creates the order and reduces stock in one transaction. */
export function createOrder(data: Checkout) {
  return db.$transaction(async (tx) => {
    const products = await tx.product.findMany({
      where: { id: { in: data.items.map((i) => i.productId) }, active: true },
    });
    const fee = data.fulfilment === "DELIVERY" ? store.deliveryFee : 0;
    const { lines, ...totals } = priceOrder(data.items, products, fee);

    // Fixed order avoids deadlocks; the stock condition stops overselling.
    for (const line of [...lines].sort((a, b) => a.productId.localeCompare(b.productId))) {
      const { count } = await tx.product.updateMany({
        where: { id: line.productId, stock: { gte: line.quantity } },
        data: { stock: { decrement: line.quantity } },
      });
      if (count === 0) throw new OrderError(`Not enough stock for ${line.name}.`);
    }

    return tx.order.create({
      data: {
        number: randomBytes(5).toString("hex").toUpperCase(),
        fulfilment: data.fulfilment,
        customerName: data.customerName,
        phone: data.phone,
        email: data.email,
        address: data.fulfilment === "DELIVERY" ? data.address : null,
        note: data.note || null,
        ...totals,
        items: { create: lines },
      },
      include: { items: true },
    });
  });
}
