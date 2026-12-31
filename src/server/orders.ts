import { randomBytes } from "node:crypto";
import { store } from "@/config/store";
import { lineKey } from "@/lib/cart";
import { OrderError, OTHER_PAYMENT_ID, priceOrder, type Checkout } from "@/lib/checkout";
import { db } from "@/lib/db";
import { bestDiscount, minimumOrderMessage } from "@/lib/discounts";

/** Creates the order and reduces stock in one transaction. */
export function createOrder(data: Checkout) {
  return db.$transaction(async (tx) => {
    const products = await tx.product.findMany({
      where: { id: { in: data.items.map((i) => i.productId) }, active: true },
      include: { variants: true },
    });
    const fee = data.fulfilment === "DELIVERY" ? store.deliveryFee : 0;
    const { lines, ...totals } = priceOrder(data.items, products, fee);

    // With no method switched on, orders fall back to paying on arrival.
    const methods = await tx.paymentMethod.findMany({ where: { enabled: true } });
    const method = methods.find((m) => m.id === data.paymentMethodId);
    if (methods.length > 0 && !method) throw new OrderError("Choose a payment option.");

    // "Other": the store sends payment details after seeing what the customer has.
    const other = method?.id === OTHER_PAYMENT_ID;
    if (other && data.paymentOther.length < 2) throw new OrderError("Tell us which payment method you have.");
    const note = [other && `Preferred payment: ${data.paymentOther}`, data.note].filter(Boolean).join("\n");

    // Past spend counts completed orders only, matched on both email and phone.
    const past = await tx.order.findMany({
      where: { status: "COMPLETED", email: { equals: data.email, mode: "insensitive" } },
      select: { phone: true, subtotal: true, discount: true },
    });
    const digits = (phone: string) => phone.replace(/\D/g, "");
    const pastSpend = past
      .filter((order) => digits(order.phone) === digits(data.phone))
      .reduce((sum, order) => sum + order.subtotal - order.discount, 0);
    const discount = bestDiscount({ subtotal: totals.subtotal, code: data.code, pastSpend });
    const short = minimumOrderMessage(totals.subtotal, discount);
    if (short) throw new OrderError(short);

    // Fixed order avoids deadlocks; the stock condition stops overselling.
    for (const line of [...lines].sort((a, b) => lineKey(a).localeCompare(lineKey(b)))) {
      if (line.variantId) {
        const { count } = await tx.productVariant.updateMany({
          where: { id: line.variantId, stock: { gte: line.quantity } },
          data: { stock: { decrement: line.quantity } },
        });
        if (count === 0) throw new OrderError(`Not enough stock for ${line.name}.`);
      }
      // Product stock is the total of its sizes, so it moves with them.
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
        note: note || null,
        ...totals,
        paymentName: method?.name,
        paymentDetails: other ? null : method?.details,
        accessKey: randomBytes(16).toString("hex"),
        discount: discount?.amount ?? 0,
        discountLabel: discount && `${discount.label} (${discount.percent}% off)`,
        total: totals.total - (discount?.amount ?? 0),
        items: { create: lines },
      },
      include: { items: true },
    });
  });
}
