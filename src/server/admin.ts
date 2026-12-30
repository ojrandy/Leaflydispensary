"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { store } from "@/config/store";
import {
  categorySchema,
  isStatus,
  nextStatuses,
  parsePrice,
  productSchema,
  slugify,
} from "@/lib/admin";
import { db } from "@/lib/db";
import { requireAdmin } from "@/server/session";
import { removeImage, saveImage, UploadError } from "@/server/uploads";

export type FormState = { message: string; errors?: Partial<Record<string, string[]>> };

const id = z.string().min(1).max(40);

const invalid = (error: z.ZodError): FormState => ({
  message: "Please check the form.",
  errors: z.flattenError(error).fieldErrors as FormState["errors"],
});

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const orderId = id.parse(formData.get("id"));
  const status = formData.get("status");
  if (!isStatus(status)) return;

  await db.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { items: true } });
    if (!order || !nextStatuses[order.status].includes(status)) return;

    // Matching on the old status means a double click cannot return stock twice.
    const { count } = await tx.order.updateMany({
      where: { id: orderId, status: order.status },
      data: { status },
    });
    if (count === 0 || status !== "CANCELLED") return;

    for (const item of [...order.items].sort((a, b) => a.productId.localeCompare(b.productId))) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
    }
  });

  revalidatePath("/admin", "layout");
}

async function uniqueSlug(name: string, taken: (slug: string) => Promise<boolean>) {
  const base = slugify(name) || "item";
  let slug = base;
  for (let n = 2; await taken(slug); n++) slug = `${base}-${n}`;
  return slug;
}

export async function saveProduct(formData: FormData): Promise<FormState> {
  await requireAdmin();

  const parsed = productSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error);

  const price = parsePrice(parsed.data.price, store.currency);
  if (price === null) {
    return { message: "Please check the form.", errors: { price: ["Enter a price such as 12.50"] } };
  }
  if (!(await db.category.findUnique({ where: { id: parsed.data.categoryId } }))) {
    return { message: "That category no longer exists." };
  }

  const productId = formData.get("id") ? id.parse(formData.get("id")) : null;
  const { stock, ...fields } = parsed.data;
  const data = {
    ...fields,
    price,
    featured: formData.has("featured"),
    active: formData.has("active"),
  };

  let image: string | undefined;
  const file = formData.get("image");
  try {
    if (file instanceof File && file.size > 0) image = await saveImage(file);
  } catch (error) {
    if (error instanceof UploadError) return { message: error.message };
    throw error;
  }
  const newImage = image ? { path: image, alt: data.name } : undefined;

  if (productId) {
    // Orders may have changed stock since the form was opened, so only write it
    // if the admin edited it, and only if it is still what they saw.
    const seen = Number(formData.get("seenStock"));
    const stockChanged = stock !== seen;
    const { count } = await db.product.updateMany({
      where: { id: productId, ...(stockChanged && { stock: seen }) },
      data: { ...data, ...(stockChanged && { stock }) },
    });
    if (count === 0) {
      if (image) await removeImage(image);
      return { message: "Stock changed while you were editing. Reload the page and try again." };
    }
    if (newImage) {
      const last = await db.productImage.aggregate({
        where: { productId },
        _max: { position: true },
      });
      await db.productImage.create({
        data: { ...newImage, productId, position: (last._max.position ?? -1) + 1 },
      });
    }
  } else {
    const slug = await uniqueSlug(data.name, async (candidate) =>
      Boolean(await db.product.findUnique({ where: { slug: candidate } })),
    );
    await db.product.create({
      data: { ...data, stock, slug, ...(newImage && { images: { create: newImage } }) },
    });
  }

  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function deleteProductImage(formData: FormData) {
  await requireAdmin();
  const imageId = id.parse(formData.get("imageId"));
  const image = await db.productImage.findUnique({ where: { id: imageId } });
  if (!image) return;

  await db.productImage.delete({ where: { id: imageId } });
  await removeImage(image.path);
  revalidatePath("/", "layout");
}

export async function saveCategory(formData: FormData): Promise<FormState> {
  await requireAdmin();

  const parsed = categorySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error);

  if (formData.get("id")) {
    await db.category.update({ where: { id: id.parse(formData.get("id")) }, data: parsed.data });
  } else {
    const slug = await uniqueSlug(parsed.data.name, async (candidate) =>
      Boolean(await db.category.findUnique({ where: { slug: candidate } })),
    );
    await db.category.create({ data: { ...parsed.data, slug } });
  }

  revalidatePath("/", "layout");
  return { message: "Saved." };
}
