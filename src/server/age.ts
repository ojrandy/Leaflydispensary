"use server";

import { cookies } from "next/headers";

export async function confirmAge() {
  (await cookies()).set("age_ok", "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}
