// Database side of the CSV import. Not a Server Action: callers must check the session.
import { slugify } from "@/lib/admin";
import { db } from "@/lib/db";
import type { ImportRow } from "@/lib/product-import";
import { syncSizes } from "@/server/sizes";
import { removeImage, saveImage } from "@/server/uploads";

export async function findExistingSkus(skus: string[]) {
  const found = await db.product.findMany({ where: { sku: { in: skus } }, select: { sku: true } });
  return new Set(found.map((p) => p.sku));
}

/** Creates or updates by SKU, in one transaction. */
export function applyImport(rows: ImportRow[]) {
  return db.$transaction(
    async (tx) => {
      const categories = new Map<string, string>();
      let position = await tx.category.count();
      let created = 0;

      for (const { line, category, sku, sizes, ...fields } of rows) {
        void line; // only used in error reports
        const categorySlug = slugify(category);
        let categoryId = categories.get(categorySlug);
        if (!categoryId) {
          const found =
            (await tx.category.findUnique({ where: { slug: categorySlug } })) ??
            (await tx.category.create({
              data: { name: category, slug: categorySlug, position: position++ },
            }));
          categoryId = found.id;
          categories.set(categorySlug, categoryId);
        }

        const data = { ...fields, categoryId };
        const existing = await tx.product.findUnique({ where: { sku }, select: { id: true } });
        if (existing) {
          // The slug stays, so published links keep working.
          await tx.product.update({ where: { id: existing.id }, data });
          if (sizes) await syncSizes(tx, existing.id, sizes);
          continue;
        }

        const base = slugify(fields.name) || "item";
        let slug = base;
        for (let n = 2; await tx.product.findUnique({ where: { slug }, select: { id: true } }); n++) {
          slug = `${base}-${n}`;
        }
        const product = await tx.product.create({ data: { description: "", ...data, sku, slug } });
        if (sizes) await syncSizes(tx, product.id, sizes);
        created++;
      }

      return { created, updated: rows.length - created };
    },
    { timeout: 60_000 },
  );
}

/**
 * Attaches an uploaded file to every product whose CSV row named it.
 * Returns how many products got it. Uploading the same name again replaces the picture.
 */
export async function attachImage(file: File) {
  const sourceName = file.name.trim().toLowerCase();
  const products = await db.product.findMany({
    where: { imageFiles: { has: sourceName } },
    include: { images: true },
  });

  for (const product of products) {
    // Each product gets its own copy, so removing one never breaks another.
    const path = await saveImage(file);
    const old = product.images.find((image) => image.sourceName === sourceName);
    if (old) {
      await db.productImage.update({ where: { id: old.id }, data: { path } });
      await removeImage(old.path);
    } else {
      await db.productImage.create({
        data: {
          productId: product.id,
          path,
          sourceName,
          alt: product.name,
          position: product.imageFiles.indexOf(sourceName),
        },
      });
    }
  }

  return products.length;
}
