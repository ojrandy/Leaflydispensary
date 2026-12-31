"use server";

import { cookies, headers } from "next/headers";
import { z } from "zod";
import { clientIp } from "@/lib/client-ip";
import { db } from "@/lib/db";
import { allow } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().trim().max(80).default(""),
  email: z.string().trim().toLowerCase().max(120).pipe(z.email("Enter a valid email")),
  consent: z.literal("on", { error: "Tick the box so we can email you" }),
});

export type WaitlistResult = { ok: boolean; message: string };

export async function joinWaitlist(_: WaitlistResult | null, form: FormData): Promise<WaitlistResult> {
  if (!(await cookies()).has("age_ok")) return { ok: false, message: "Please confirm your age first." };

  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };

  const ip = await headers().then((h) => clientIp((n) => h.get(n)));
  if (!allow(`waitlist:${ip}`, 5, 10 * 60_000)) {
    return { ok: false, message: "Too many tries. Please wait a few minutes." };
  }

  const { email, name } = parsed.data;
  try {
    // The same answer for new and existing addresses, so the list cannot be probed.
    await db.waitlistEntry.upsert({ where: { email }, create: { email, name: name || null }, update: {} });
  } catch (error) {
    console.error("Waiting list signup failed", error);
    return { ok: false, message: "We could not save that. Please try again." };
  }
  return { ok: true, message: "You are on the list." };
}
