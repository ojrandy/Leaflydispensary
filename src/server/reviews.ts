"use server";

import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { z } from "zod";
import { clientIp } from "@/lib/client-ip";
import { db } from "@/lib/db";
import { allow } from "@/lib/rate-limit";
import { reviewSchema } from "@/lib/reviews";
import { findCustomerOrder } from "@/server/order-access";
import { requireAdmin } from "@/server/session";

export type ReviewResult = { ok: boolean; message: string };

export async function submitReview(_: ReviewResult | null, form: FormData): Promise<ReviewResult> {
  const parsed = reviewSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const { number, key, productId, rating, name, comment } = parsed.data;
  // Hidden from people, so only a bot fills it in. It gets the usual answer and nothing is saved.
  const thanks = { ok: true, message: "Thank you. Your review will appear once we have checked it." };
  if (form.get("website")) return thanks;

  const ip = await headers().then((h) => clientIp((n) => h.get(n)));
  if (!allow(`review:${ip}`, 5, 10 * 60_000)) {
    return { ok: false, message: "Too many tries. Please wait a few minutes." };
  }

  let orderId: string | null = null;
  if (number) {
    // Only the person who holds the order can post a verified review, and only for what was in it.
    const order = await findCustomerOrder(number, key);
    if (!order || order.status !== "COMPLETED" || !order.items.some((item) => item.productId === productId)) {
      return { ok: false, message: "This order cannot be used to review that product." };
    }
    orderId = order.id;
  } else {
    if (!(await cookies()).has("age_ok")) return { ok: false, message: "Please confirm your age first." };
    if (!(await db.product.findFirst({ where: { id: productId, active: true }, select: { id: true } }))) {
      return { ok: false, message: "This product is no longer available." };
    }
  }

  const { count } = await db.review.createMany({
    data: [{ orderId, productId, rating, name, comment }],
    skipDuplicates: true,
  });
  if (count === 0) return { ok: false, message: "You have already reviewed this product." };

  revalidatePath("/admin/reviews");
  return thanks;
}

export async function moderateReview(formData: FormData) {
  await requireAdmin();
  const { id, status } = z
    .object({ id: z.string().min(1).max(40), status: z.enum(["APPROVED", "REJECTED"]) })
    .parse(Object.fromEntries(formData));
  await db.review.updateMany({ where: { id }, data: { status } });
  revalidatePath("/", "layout");
}
