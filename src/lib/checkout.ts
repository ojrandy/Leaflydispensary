import { z } from "zod";
import { lineKey, MAX_LINES, MAX_QUANTITY, type CartItem } from "./cart";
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
    paymentMethodId: z.string().max(60).default(""),
    paymentOther: z.string().trim().max(60).default(""),
    items: z
      .array(
        z.object({
          productId: z.string().min(1).max(40),
          variantId: z.string().min(1).max(40).optional(),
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

/** The payment option for customers who have none of the listed methods. */
export const OTHER_PAYMENT_ID = "pm-other";

export class OrderError extends Error {}

type Priced = {
  id: string;
  name: string;
  price: number;
  salePrice?: number | null;
  stock: number;
  variants?: { id: string; label: string; price: number; stock: number }[];
};

/** Prices the order from database products. Never trusts amounts from the browser. */
export function priceOrder(items: CartItem[], products: Priced[], deliveryFee: number) {
  const wanted = new Map<string, CartItem>();
  for (const item of items) {
    const key = lineKey(item);
    wanted.set(key, { ...item, quantity: (wanted.get(key)?.quantity ?? 0) + item.quantity });
  }

  const lines = [...wanted.values()].map(({ productId, variantId, quantity }) => {
    const product = products.find((p) => p.id === productId);
    if (!product) throw new OrderError("A product in your cart is no longer available.");
    if (quantity > MAX_QUANTITY) throw new OrderError(`Limit of ${MAX_QUANTITY} per product.`);

    const sizes = product.variants ?? [];
    const size = variantId ? sizes.find((v) => v.id === variantId) : undefined;
    if (sizes.length > 0 && !size) throw new OrderError(`Choose a size for ${product.name}.`);
    if (!sizes.length && variantId) throw new OrderError("A product in your cart is no longer available.");

    const name = size ? `${product.name} (${size.label})` : product.name;
    if (quantity > (size ? size.stock : product.stock)) throw new OrderError(`Not enough stock for ${name}.`);
    return {
      productId,
      quantity,
      name,
      unitPrice: size ? size.price : currentPrice(product),
      ...(size && { variantId: size.id, variantLabel: size.label }),
    };
  });

  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  return { lines, subtotal, deliveryFee, total: subtotal + deliveryFee };
}
