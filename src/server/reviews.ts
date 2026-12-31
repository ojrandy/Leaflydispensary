"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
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

  const ip = await headers().then((h) => clientIp((n) => h.get(n)));
  if (!allow(`review:${ip}`, 20, 10 * 60_000)) {
    return { ok: false, message: "Too many tries. Please wait a few minutes." };
  }

  const { number, key, productId, rating, name, comment } = parsed.data;
  // Only the person who holds the order can review, and only what was in it.
  const order = await findCustomerOrder(number, key);
  if (!order || order.status !== "COMPLETED" || !order.items.some((item) => item.productId === productId)) {
    return { ok: false, message: "You can review products after your order is completed." };
  }

  const { count } = await db.review.createMany({
    data: [{ orderId: order.id, productId, rating, name, comment }],
    skipDuplicates: true,
  });
  if (count === 0) return { ok: false, message: "You have already reviewed this product." };

  revalidatePath("/admin/reviews");
  return { ok: true, message: "Thank you. Your review will appear once we have checked it." };
}

export async function moderateReview(formData: FormData) {
  await requireAdmin();
  const { id, status } = z
    .object({ id: z.string().min(1).max(40), status: z.enum(["APPROVED", "REJECTED"]) })
    .parse(Object.fromEntries(formData));
  await db.review.updateMany({ where: { id }, data: { status } });
  revalidatePath("/", "layout");
}
