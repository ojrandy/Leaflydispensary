"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { parseCsv } from "@/lib/csv";
import { db } from "@/lib/db";
import { requireAdmin } from "@/server/session";

const MAX_FILE_BYTES = 12 * 1024 * 1024;
const BATCH_SIZE = 2_500;

type ReviewImportSummary = {
  matched: number;
  unmatched: number;
  invalid: number;
  inserted?: number;
  saved: boolean;
};
export type ReviewImportState = { message: string; summary?: ReviewImportSummary };

type PreparedReview = {
  id: string;
  productId: string;
  rating: number;
  name: string;
  comment: string;
  createdAt: Date;
  status: "APPROVED";
};

function headerIndex(headers: string[], name: string) {
  return headers.findIndex((header) => header.trim().toLowerCase() === name.toLowerCase());
}

export async function importLegacyReviews(formData: FormData): Promise<ReviewImportState> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { message: "Choose the old site reviews CSV." };
  if (!file.name.toLowerCase().endsWith(".csv")) return { message: "Choose a CSV file." };
  if (file.size > MAX_FILE_BYTES) return { message: "The CSV must be 12 MB or smaller." };

  let records: string[][];
  try {
    records = parseCsv(await file.text());
  } catch {
    return { message: "The CSV could not be read. Check its quoting and try again." };
  }

  const headers = records[0];
  if (!headers) return { message: "The CSV is empty." };
  const columns = {
    id: headerIndex(headers, "reviewer-ID"),
    sku: headerIndex(headers, "sku"),
    name: headerIndex(headers, "Name"),
    rating: headerIndex(headers, "Rating"),
    title: headerIndex(headers, "Title"),
    body: headerIndex(headers, "Body"),
    date: headerIndex(headers, "Date"),
  };
  if (Object.values(columns).some((index) => index < 0)) {
    return { message: "This file needs the old site columns: reviewer-ID, sku, Name, Rating, Title, Body, Date." };
  }

  const products = await db.product.findMany({ where: { active: true }, select: { id: true, sku: true } });
  const productIds = new Map(products.flatMap((product) => product.sku ? [[product.sku.trim().toUpperCase(), product.id] as const] : []));
  const accepted: PreparedReview[] = [];
  let unmatched = 0;
  let invalid = 0;

  for (const [index, cells] of records.slice(1).entries()) {
    const value = (column: number) => (cells[column] ?? "").trim();
    const sku = value(columns.sku);
    const name = value(columns.name);
    const ratingText = value(columns.rating);
    const rating = Number(ratingText);
    const dateText = value(columns.date);
    const title = value(columns.title);
    const body = value(columns.body);
    const createdAt = /^\d{4}-\d{2}-\d{2}$/.test(dateText) ? new Date(`${dateText}T00:00:00.000Z`) : new Date(Number.NaN);

    if (!sku || !name || !Number.isInteger(rating) || rating < 1 || rating > 5 || Number.isNaN(createdAt.getTime()) || createdAt.toISOString().slice(0, 10) !== dateText) {
      invalid++;
      continue;
    }
    const productId = productIds.get(sku.toUpperCase());
    if (!productId) {
      unmatched++;
      continue;
    }

    const comment = [title, body].filter(Boolean).join("\n\n");
    const id = `legacy_${createHash("sha256").update(`${index}\0${sku}\0${name}\0${ratingText}\0${dateText}\0${comment}`).digest("hex").slice(0, 32)}`;
    accepted.push({ id, productId, rating, name, comment, createdAt, status: "APPROVED" });
  }

  const confirm = formData.get("confirm") === "1";
  const summary = { matched: accepted.length, unmatched, invalid, saved: false };
  if (!confirm) return { message: "Preview ready. Nothing has been saved yet.", summary };
  if (accepted.length === 0) return { message: "There are no valid reviews matched to active products.", summary };

  try {
    const batches = [];
    for (let offset = 0; offset < accepted.length; offset += BATCH_SIZE) {
      batches.push(db.review.createMany({ data: accepted.slice(offset, offset + BATCH_SIZE), skipDuplicates: true }));
    }
    const results = await db.$transaction(batches, { maxWait: 10_000, timeout: 120_000 });
    const inserted = results.reduce((total, result) => total + result.count, 0);
    revalidatePath("/", "layout");
    revalidatePath("/admin/reviews");
    return {
      message: `Import finished. Added ${inserted}; ${accepted.length - inserted} were already present.`,
      summary: { ...summary, inserted, saved: true },
    };
  } catch (error) {
    console.error("Legacy review import failed", error);
    return { message: "The import failed and was rolled back. You can try again." };
  }
}
