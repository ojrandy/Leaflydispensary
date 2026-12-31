import type { Prisma } from "@/generated/prisma/client";
import { summarise, type Size } from "@/lib/variants";

/**
 * Makes a product's sizes match `sizes`. Sizes are matched by name, so the ids
 * in customers' carts stay valid, and the product's price and stock follow.
 * An empty list removes all sizes and leaves the product's own price and stock.
 */
export async function syncSizes(tx: Prisma.TransactionClient, productId: string, sizes: Size[]) {
  await tx.productVariant.deleteMany({
    where: { productId, label: { notIn: sizes.map((s) => s.label) } },
  });
  for (const [position, size] of sizes.entries()) {
    await tx.productVariant.upsert({
      where: { productId_label: { productId, label: size.label } },
      create: { productId, ...size, position },
      update: { price: size.price, stock: size.stock, position },
    });
  }
  if (sizes.length > 0) await tx.product.update({ where: { id: productId }, data: summarise(sizes) });
}
