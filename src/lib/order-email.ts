import { store } from "../config/store";
import { formatMoney } from "./money";

export type EmailOrder = {
  number: string;
  fulfilment: "DELIVERY" | "PICKUP";
  customerName: string;
  phone: string;
  email: string;
  address: string | null;
  note: string | null;
  deliveryFee: number;
  total: number;
  discount?: number;
  discountLabel?: string | null;
  paymentName?: string | null;
  paymentDetails?: string | null;
  accessKey?: string | null;
  items: { name: string; quantity: number; unitPrice: number }[];
};

function summary(order: EmailOrder) {
  return [
    ...order.items.map((i) => `${i.quantity} x ${i.name} - ${formatMoney(i.unitPrice * i.quantity)}`),
    ...(order.discount ? [`${order.discountLabel} - -${formatMoney(order.discount)}`] : []),
    `Delivery - ${formatMoney(order.deliveryFee)}`,
    `Total - ${formatMoney(order.total)}`,
  ].join("\n");
}

const method = (order: EmailOrder) => (order.fulfilment === "DELIVERY" ? "delivery" : "pickup");

export function storeEmail(order: EmailOrder) {
  return {
    subject: `New order ${order.number}`,
    text: [
      `New ${method(order)} order ${order.number}`,
      "",
      `Name: ${order.customerName}`,
      `Phone: ${order.phone}`,
      `Email: ${order.email}`,
      ...(order.paymentName ? [`Payment: ${order.paymentName} (awaiting proof)`] : []),
      ...(order.address ? [`Address: ${order.address}`] : []),
      ...(order.note ? [`Note: ${order.note}`] : []),
      "",
      summary(order),
    ].join("\n"),
  };
}

/**
 * Sent to an address anyone can type into checkout, so it repeats none of the
 * free text from the form. That stops the store being used to send spam.
 */
export function customerEmail(order: EmailOrder) {
  return {
    subject: `${store.name}: order ${order.number} received`,
    text: [
      `We received your order ${order.number}.`,
      "",
      summary(order),
      "",
      ...(order.paymentName && !order.paymentDetails
        ? [
            "We will email you the payment details for your method shortly.",
            `Your order: https://${store.domain}/order/${order.number}?key=${order.accessKey}`,
          ]
        : order.paymentName
        ? [
            `Pay with ${order.paymentName}:`,
            order.paymentDetails ?? "",
            "",
            "Then upload a screenshot of your payment here. We accept the order once we have checked it:",
            `https://${store.domain}/order/${order.number}?key=${order.accessKey}`,
          ]
        : [`Payment is on ${method(order)}. We will contact you to confirm.`]),
      "",
      store.name,
    ].join("\n"),
  };
}
