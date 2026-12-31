import { db } from "@/lib/db";
import { requireAdmin } from "@/server/session";
import { readImage } from "@/server/uploads";

const types = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;

/** Payment screenshots are private, so they are only served to a signed-in admin. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const order = await db.order.findUnique({ where: { id: (await params).id }, select: { proofPath: true } });
  const image = order?.proofPath ? await readImage(order.proofPath, "proofs") : null;
  if (!order?.proofPath || !image) return new Response("Not found", { status: 404 });

  return new Response(new Uint8Array(image), {
    headers: {
      "Content-Type": types[order.proofPath.split(".").pop() as keyof typeof types],
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
