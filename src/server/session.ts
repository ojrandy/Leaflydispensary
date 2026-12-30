import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

/** Call at the top of every admin page, query and action. */
export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  const admin = email
    ? await db.adminUser.findUnique({ where: { email }, select: { id: true, email: true } })
    : null;
  if (!admin) redirect("/admin/login");
  return admin;
}
