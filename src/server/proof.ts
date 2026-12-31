"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { clientIp } from "@/lib/client-ip";
import { db } from "@/lib/db";
import { allow } from "@/lib/rate-limit";
import { sendProofNotice } from "@/server/mail";
import { findCustomerOrder } from "@/server/order-access";
import { saveImage, removeImage, UploadError } from "@/server/uploads";

const schema = z.object({
  number: z.string().min(1).max(20),
  key: z.string().max(64).default(""),
  reference: z.string().trim().min(3, "Enter the payment reference").max(100),
});

export async function submitProof(formData: FormData): Promise<{ ok: boolean; message: string }> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: "Enter the payment reference (at least 3 characters)." };

  const file = formData.get("proof");
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Attach a screenshot of the payment." };

  const ip = await headers().then((h) => clientIp((n) => h.get(n)));
  if (!allow(`proof:${ip}`, 10, 10 * 60_000)) {
    return { ok: false, message: "Too many uploads. Please wait a few minutes." };
  }

  const { number, key, reference } = parsed.data;
  const order = await findCustomerOrder(number, key);
  if (!order || !order.paymentDetails || order.status !== "NEW") {
    return { ok: false, message: "This order no longer accepts proof of payment." };
  }

  let name: string;
  try {
    name = await saveImage(file, "proofs");
  } catch (error) {
    if (error instanceof UploadError) return { ok: false, message: error.message };
    throw error;
  }

  // Matching on the status stops a late upload changing an order already handled.
  const { count } = await db.order.updateMany({
    where: { id: order.id, status: "NEW" },
    data: { proofPath: name, proofReference: reference, proofAt: new Date() },
  });
  if (count === 0) {
    await removeImage(name, "proofs");
    return { ok: false, message: "This order no longer accepts proof of payment." };
  }
  if (order.proofPath) await removeImage(order.proofPath, "proofs");

  after(() => sendProofNotice(number, reference));
  revalidatePath(`/order/${number}`);
  return { ok: true, message: "Proof received. We will check it and accept your order." };
}
