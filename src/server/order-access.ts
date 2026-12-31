import { cookies } from "next/headers";
import { db } from "@/lib/db";

/** A customer sees an order from the browser that placed it, or with the key from their email. */
export async function findCustomerOrder(number: string, key?: string) {
  const id = (await cookies()).get("last_order")?.value;
  const allowed = [...(id ? [{ id }] : []), ...(key ? [{ accessKey: key }] : [])];
  if (allowed.length === 0) return null;
  return db.order.findFirst({ where: { number, OR: allowed }, include: { items: true } });
}
