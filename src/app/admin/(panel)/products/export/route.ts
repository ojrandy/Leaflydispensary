import { store } from "@/config/store";
import { db } from "@/lib/db";
import { productsToCsv } from "@/lib/product-import";
import { requireAdmin } from "@/server/session";

export async function GET() {
  // Layouts do not protect route handlers.
  await requireAdmin();

  const products = await db.product.findMany({
    orderBy: { sku: "asc" },
    include: {
      category: { select: { name: true } },
      variants: { orderBy: { position: "asc" }, select: { label: true, price: true, stock: true } },
    },
  });

  return new Response(productsToCsv(products, store.currency), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="products.csv"',
      "Cache-Control": "no-store",
    },
  });
}
