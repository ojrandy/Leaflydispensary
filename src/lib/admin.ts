import { z } from "zod";
import { parseList } from "./product-fields";

export type OrderStatus = "NEW" | "CONFIRMED" | "READY" | "COMPLETED" | "CANCELLED";

export const statusLabels: Record<OrderStatus, string> = {
  NEW: "New",
  CONFIRMED: "Accepted",
  READY: "Out for delivery",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

/** The label for one order, which depends on its payment and how it is received. */
export function orderLabel(order: {
  status: OrderStatus;
  fulfilment: "DELIVERY" | "PICKUP";
  paymentName: string | null;
  proofPath: string | null;
}) {
  if (order.status === "NEW" && order.paymentName) return order.proofPath ? "Proof received" : "Awaiting payment";
  if (order.status === "READY" && order.fulfilment === "PICKUP") return "Ready for pickup";
  return statusLabels[order.status];
}

/** Which statuses an order may move to. Completed and cancelled are final. */
export const nextStatuses: Record<OrderStatus, OrderStatus[]> = {
  NEW: ["CONFIRMED", "CANCELLED"],
  CONFIRMED: ["READY", "CANCELLED"],
  READY: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
};

export function isStatus(value: unknown): value is OrderStatus {
  return typeof value === "string" && Object.hasOwn(statusLabels, value);
}

export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function fractionDigits(currency: string) {
  return new Intl.NumberFormat("en", { style: "currency", currency }).resolvedOptions()
    .maximumFractionDigits ?? 2;
}

/** Turns "12.50" into 1250 without floating point. Returns null if it is not a valid price. */
export function parsePrice(text: string, currency: string): number | null {
  const digits = fractionDigits(currency);
  const match = /^(\d{1,7})(?:\.(\d+))?$/.exec(text.trim());
  if (!match) return null;
  const fraction = match[2] ?? "";
  if (fraction.length > digits) return null;
  return Number(match[1] + fraction.padEnd(digits, "0"));
}

export function priceToInput(amount: number, currency: string) {
  const digits = fractionDigits(currency);
  return (amount / 10 ** digits).toFixed(digits);
}

const percent = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : Number(v)))
  .pipe(z.number("Enter a number").min(0).max(100).nullable());

const stock = z
  .string()
  .trim()
  .regex(/^\d{1,6}$/, "Enter a whole number")
  .transform(Number);

export const productSchema = z.object({
  name: z.string().trim().min(2, "Enter a name").max(100),
  categoryId: z.string().min(1, "Choose a category").max(40),
  description: z.string().trim().max(3000),
  price: z.string().trim().max(20),
  stock,
  thc: percent,
  cbd: percent,
  sku: z.string().trim().max(60).default(""),
  brand: z.string().trim().max(60).default("").transform((v) => v || null),
  unit: z.string().trim().max(30).default("").transform((v) => v || null),
  strainType: z.enum(["NONE", "INDICA", "SATIVA", "HYBRID"]).default("NONE"),
  salePrice: z.string().trim().max(20).default(""),
  effects: z.string().max(500).default("").transform(parseList),
  flavours: z.string().max(500).default("").transform(parseList),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Enter a name").max(60),
  position: z
    .string()
    .trim()
    .regex(/^\d{1,4}$/, "Enter a whole number")
    .transform(Number),
});

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

/** Identifies an image by its first bytes. The file name and MIME type are not trusted. */
export function imageExtension(bytes: Uint8Array): "jpg" | "png" | "webp" | null {
  const starts = (signature: number[], at = 0) => signature.every((b, i) => bytes[at + i] === b);
  if (starts([0xff, 0xd8, 0xff])) return "jpg";
  if (starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "png";
  if (starts([0x52, 0x49, 0x46, 0x46]) && starts([0x57, 0x45, 0x42, 0x50], 8)) return "webp";
  return null;
}

export const uploadName = /^[a-f0-9]{32}\.(jpg|png|webp)$/;
