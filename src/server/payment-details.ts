"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import type { FormState } from "@/server/admin";
import { sendPaymentDetailsEmail } from "@/server/mail";
import { requireAdmin } from "@/server/session";

const schema = z.object({
  id: z.string().min(1).max(40),
  details: z.string().trim().min(3).max(1000),
});

/** Gives an "Other" order its payment details and emails them to the customer. */
export async function sendPaymentDetails(formData: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { message: "Enter the payment details." };

  const { id, details } = parsed.data;
  const { count } = await db.order.updateMany({
    where: { id, status: "NEW", paymentName: { not: null } },
    data: { paymentDetails: details },
  });
  if (count === 0) return { message: "This order can no longer be changed." };

  const order = await db.order.findUniqueOrThrow({ where: { id } });
  revalidatePath("/admin", "layout");
  const sent = await sendPaymentDetailsEmail(order);
  return {
    message: sent
      ? "Sent to the customer."
      : "Saved and shown on the order page, but the email failed. Contact the customer.",
  };
}
