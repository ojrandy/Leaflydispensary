"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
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
import { parseSizes, summarise } from "@/lib/variants";
import { MAX_CSV_BYTES, parseProducts, type Rejection } from "@/lib/product-import";
import { sendReviewInvite } from "@/server/mail";
import { syncSizes } from "@/server/sizes";
import { applyImport, attachImage, findExistingSkus } from "@/server/import";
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

  const completed = await db.$transaction(async (tx) => {
    const order = await tx.order.findUnique({ where: { id: orderId }, include: { items: true } });
    if (!order || !nextStatuses[order.status].includes(status)) return;
    // An online payment order cannot be accepted before its proof arrives.
    if (status === "CONFIRMED" && order.paymentName && !order.proofPath) return;

    // Matching on the old status means a double click cannot return stock twice.
    const { count } = await tx.order.updateMany({
      where: { id: orderId, status: order.status },
      data: { status },
    });
    if (count === 0) return;
    if (status === "COMPLETED") return order;
    if (status !== "CANCELLED") return;

    for (const item of [...order.items].sort((a, b) => a.productId.localeCompare(b.productId))) {
      if (item.variantId) {
        await tx.productVariant.updateMany({
          where: { id: item.variantId },
          data: { stock: { increment: item.quantity } },
        });
      }
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { increment: item.quantity } },
      });
    }
  });

  if (completed?.accessKey) after(() => sendReviewInvite(completed));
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

  const sizeList = parseSizes(String(formData.get("sizes") ?? ""), store.currency);
  if (!sizeList.ok) return { message: "Please check the form.", errors: { sizes: [sizeList.message] } };
  const sizes = sizeList.sizes;

  // With sizes, the price and stock fields are replaced by the lowest price and the total.
  const price = sizes.length > 0 ? summarise(sizes).price : parsePrice(parsed.data.price, store.currency);
  if (price === null) {
    return { message: "Please check the form.", errors: { price: ["Enter a price such as 12.50"] } };
  }
  if (!(await db.category.findUnique({ where: { id: parsed.data.categoryId } }))) {
    return { message: "That category no longer exists." };
  }

  const productId = formData.get("id") ? id.parse(formData.get("id")) : null;
  const { stock: stockField, sku, salePrice: saleText, ...fields } = parsed.data;
  const stock = sizes.length > 0 ? summarise(sizes).stock : stockField;

  const salePrice = saleText && sizes.length === 0 ? parsePrice(saleText, store.currency) : null;
  if (saleText && sizes.length === 0 && (salePrice === null || salePrice >= price)) {
    return { message: "Please check the form.", errors: { salePrice: ["Enter an amount below the price, or leave it empty"] } };
  }
  if (sku) {
    const other = await db.product.findUnique({ where: { sku }, select: { id: true } });
    if (other && other.id !== productId) {
      return { message: "Please check the form.", errors: { sku: ["Another product has this SKU"] } };
    }
  }

  const data = {
    ...fields,
    sku: sku || null,
    salePrice,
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

  if (productId && sizes.length > 0) {
    // Sizes carry their own stock, so the edit guard below does not apply.
    await db.$transaction(async (tx) => {
      await tx.product.update({ where: { id: productId }, data });
      await syncSizes(tx, productId, sizes);
    });
  } else if (productId) {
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
    await db.productVariant.deleteMany({ where: { productId } });
  } else {
    const slug = await uniqueSlug(data.name, async (candidate) =>
      Boolean(await db.product.findUnique({ where: { slug: candidate } })),
    );
    await db.$transaction(async (tx) => {
      const created = await tx.product.create({ data: { ...data, stock, slug } });
      await syncSizes(tx, created.id, sizes);
      if (newImage) await tx.productImage.create({ data: { ...newImage, productId: created.id } });
    });
  }

  if (productId && newImage) {
    const last = await db.productImage.aggregate({ where: { productId }, _max: { position: true } });
    await db.productImage.create({
      data: { ...newImage, productId, position: (last._max.position ?? -1) + 1 },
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

export type ImportState = {
  message: string;
  summary?: { create: number; update: number; rejected: Rejection[]; saved: boolean };
};

/** Previews the file, or saves it when `confirm` is set. The file is re-checked both times. */
export async function importProducts(formData: FormData): Promise<ImportState> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { message: "Choose a CSV file." };
  if (file.size > MAX_CSV_BYTES) return { message: "The file must be 1 MB or smaller." };

  const parsed = parseProducts(await file.text(), store.currency);
  if (!parsed.ok) return { message: parsed.message };
  const { rows, rejected } = parsed;

  if (formData.get("confirm") !== "1") {
    const existing = await findExistingSkus(rows.map((r) => r.sku));
    const update = rows.filter((r) => existing.has(r.sku)).length;
    return {
      message: "Check the preview. Nothing has been saved yet.",
      summary: { create: rows.length - update, update, rejected, saved: false },
    };
  }

  try {
    const { created, updated } = await applyImport(rows);
    revalidatePath("/", "layout");
    return {
      message: "Import finished.",
      summary: { create: created, update: updated, rejected, saved: true },
    };
  } catch (error) {
    console.error("Import failed", error);
    return { message: "The import failed and nothing was saved. Please try again." };
  }
}

/** One file per call, so a large set of pictures stays under the request size limit. */
export async function uploadProductImage(formData: FormData): Promise<string> {
  await requireAdmin();

  const file = formData.get("image");
  if (!(file instanceof File) || file.size === 0) return "No file received.";
  try {
    const count = await attachImage(file);
    if (count === 0) return "No product lists this file name.";
    revalidatePath("/", "layout");
    return `Added to ${count} product${count === 1 ? "" : "s"}.`;
  } catch (error) {
    if (error instanceof UploadError) return error.message;
    throw error;
  }
}

const paymentSchema = z.object({
  name: z.string().trim().min(2, "Enter a name").max(60),
  details: z.string().trim().max(1000).default(""),
});

export async function savePaymentMethod(formData: FormData): Promise<FormState> {
  await requireAdmin();

  const parsed = paymentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error);
  const { name, details } = parsed.data;
  const enabled = formData.has("enabled");
  if (enabled && !details) {
    return { message: "Please check the form.", errors: { details: ["Enter the payment details before switching it on"] } };
  }

  const methodId = formData.get("id") ? id.parse(formData.get("id")) : null;
  const same = await db.paymentMethod.findUnique({ where: { name }, select: { id: true } });
  if (same && same.id !== methodId) return { message: "That payment option already exists." };

  let logo: string | undefined;
  const file = formData.get("logo");
  try {
    if (file instanceof File && file.size > 0) logo = await saveImage(file);
  } catch (error) {
    if (error instanceof UploadError) return { message: error.message };
    throw error;
  }

  const data = { name, details, enabled, ...(logo && { logo }) };
  if (methodId) {
    const old = await db.paymentMethod.findUnique({ where: { id: methodId }, select: { logo: true } });
    await db.paymentMethod.update({ where: { id: methodId }, data });
    if (logo && old?.logo) await removeImage(old.logo);
  } else {
    await db.paymentMethod.create({ data: { ...data, category: "Other", position: 1000 } });
  }

  revalidatePath("/", "layout");
  return { message: enabled ? "Saved. Customers can now choose it." : "Saved. It is switched off." };
}
