import { z } from "zod";
import { MAX_LINES, MAX_QUANTITY, type CartItem } from "./cart";
import { isValidCode } from "./discounts";
import { currentPrice } from "./pricing";

export const checkoutSchema = z
  .object({
    customerName: z.string().trim().min(2, "Enter your name").max(80),
    phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number"),
    email: z.string().trim().max(120).pipe(z.email("Enter a valid email")),
    fulfilment: z.enum(["DELIVERY", "PICKUP"]),
    address: z.string().trim().max(300).default(""),
    note: z.string().trim().max(500).default(""),
    code: z
      .string()
      .trim()
      .max(30)
      .default("")
      .refine((code) => code === "" || isValidCode(code), "That code is not valid"),
    items: z
      .array(
        z.object({
          productId: z.string().min(1).max(40),
          quantity: z.number().int().min(1).max(MAX_QUANTITY),
        }),
      )
      .min(1, "Your cart is empty")
      .max(MAX_LINES),
  })
  .refine((data) => data.fulfilment === "PICKUP" || data.address.length >= 5, {
    path: ["address"],
    message: "Enter a delivery address",
  });

export type Checkout = z.infer<typeof checkoutSchema>;

export class OrderError extends Error {}

type Priced = { id: string; name: string; price: number; salePrice?: number | null; stock: number };

/** Prices the order from database products. Never trusts amounts from the browser. */
export function priceOrder(items: CartItem[], products: Priced[], deliveryFee: number) {
  const quantities = new Map<string, number>();
  for (const { productId, quantity } of items) {
    quantities.set(productId, (quantities.get(productId) ?? 0) + quantity);
  }

  const lines = [...quantities].map(([productId, quantity]) => {
    const product = products.find((p) => p.id === productId);
    if (!product) throw new OrderError("A product in your cart is no longer available.");
    if (quantity > MAX_QUANTITY) throw new OrderError(`Limit of ${MAX_QUANTITY} per product.`);
    if (quantity > product.stock) {
      throw new OrderError(`Not enough stock for ${product.name}.`);
    }
    return { productId, quantity, name: product.name, unitPrice: currentPrice(product) };
  });

  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  return { lines, subtotal, deliveryFee, total: subtotal + deliveryFee };
}
