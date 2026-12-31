"use server";

import { cookies, headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { lineKey, MAX_LINES, MAX_QUANTITY } from "@/lib/cart";
import { checkoutSchema, OrderError } from "@/lib/checkout";
import { clientIp } from "@/lib/client-ip";
import { db } from "@/lib/db";
import { currentPrice } from "@/lib/pricing";
import { allow } from "@/lib/rate-limit";
import { sendOrderEmails } from "@/server/mail";
import { createOrder } from "@/server/orders";

const cartLines = z
  .array(z.object({ productId: z.string().max(40), variantId: z.string().max(40).optional() }))
  .max(MAX_LINES);

/** Current price, stock and picture for each cart line. Lines that cannot be bought are left out. */
export async function getCartProducts(input: unknown) {
  const parsed = cartLines.safeParse(input);
  if (!parsed.success) return [];

  const products = await db.product.findMany({
    where: { id: { in: parsed.data.map((l) => l.productId) }, active: true },
    select: {
      id: true,
      slug: true,
      name: true,
      price: true,
      salePrice: true,
      stock: true,
      variants: { select: { id: true, label: true, price: true, stock: true } },
      images: { select: { path: true, alt: true }, orderBy: { position: "asc" }, take: 1 },
    },
  });

  return parsed.data.flatMap((line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return [];
    const size = product.variants.find((v) => v.id === line.variantId);
    // A product with sizes needs a valid size; one without must not have one.
    if (product.variants.length > 0 ? !size : line.variantId) return [];
    return [
      {
        key: lineKey(line),
        productId: product.id,
        variantId: size?.id,
        variantLabel: size?.label,
        slug: product.slug,
        name: product.name,
        image: product.images[0],
        price: size ? size.price : currentPrice(product),
        available: Math.min(size ? size.stock : product.stock, MAX_QUANTITY),
      },
    ];
  });
}

export type OrderResult =
  | { ok: true; number: string }
  | { ok: false; message: string; errors?: Partial<Record<string, string[]>> };

export async function placeOrder(input: unknown): Promise<OrderResult> {
  const cookieStore = await cookies();
  if (!cookieStore.has("age_ok")) return { ok: false, message: "Please confirm your age first." };

  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please check the form.",
      errors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const ip = await headers().then((h) => clientIp((n) => h.get(n)));
  if (!allow(`order:${ip}`, 5, 10 * 60_000)) {
    return { ok: false, message: "Too many orders. Please wait a few minutes." };
  }

  try {
    const order = await createOrder(parsed.data);
    // Runs after the response, so a slow mail server never delays checkout.
    after(() => sendOrderEmails(order));
    // Only this browser can open the confirmation page.
    cookieStore.set("last_order", order.id, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return { ok: true, number: order.number };
  } catch (error) {
    if (error instanceof OrderError) return { ok: false, message: error.message };
    console.error("Order failed", error);
    return { ok: false, message: "We could not place your order. Please try again." };
  }
}
