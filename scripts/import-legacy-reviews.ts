import "dotenv/config";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { db } from "../src/lib/db";

type Row = Record<string, string>;

function parseCsv(input: string): Row[] {
  const records: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (quoted) {
      if (char === '"' && input[i + 1] === '"') { field += '"'; i++; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\n") { row.push(field.replace(/\r$/, "")); records.push(row); row = []; field = ""; }
    else field += char;
  }
  if (field.length || row.length) { row.push(field.replace(/\r$/, "")); records.push(row); }
  const [headers, ...data] = records;
  if (!headers?.length) throw new Error("CSV has no header row.");
  return data.filter((cells) => cells.some((cell) => cell.trim())).map((cells) =>
    Object.fromEntries(headers.map((header, index) => [header.trim(), (cells[index] ?? "").trim()])),
  );
}

async function main() {
const csvPath = process.argv[2];
if (!csvPath) throw new Error("Usage: npx tsx scripts/import-legacy-reviews.ts <full-reviews.csv>");

try {
  const rows = parseCsv(await readFile(csvPath, "utf8"));
  const required = ["sku", "Name", "Rating", "Title", "Body", "Date"];
  if (required.some((key) => !(key in (rows[0] ?? {})))) throw new Error(`CSV must include: ${required.join(", ")}`);

  const products = await db.product.findMany({ where: { active: true }, select: { id: true, sku: true } });
  const productIds = new Map(products.flatMap((product) => product.sku ? [[product.sku.trim().toUpperCase(), product.id] as const] : []));
  const accepted = [];
  let invalid = 0;
  let unmatched = 0;
  for (const [index, row] of rows.entries()) {
    const productId = productIds.get(row.sku.trim().toUpperCase());
    const rating = Number(row.Rating);
    const createdAt = new Date(row.Date);
    if (!productId) { unmatched++; continue; }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !row.Name || Number.isNaN(createdAt.getTime())) { invalid++; continue; }
    const comment = [row.Title, row.Body].filter(Boolean).join("\n\n");
    const id = `legacy_${createHash("sha256").update(`${index}\0${row.sku}\0${row.Name}\0${row.Rating}\0${row.Date}\0${comment}`).digest("hex").slice(0, 32)}`;
    accepted.push({ id, productId, rating, name: row.Name, comment, createdAt, status: "APPROVED" as const });
  }
  console.log(`Rows: ${rows.length}; matching active products: ${accepted.length}; unmatched SKUs: ${unmatched}; invalid rows: ${invalid}.`);
  let inserted = 0;
  for (let offset = 0; offset < accepted.length; offset += 500) {
    const result = await db.review.createMany({ data: accepted.slice(offset, offset + 500), skipDuplicates: true });
    inserted += result.count;
  }
  console.log(`Inserted ${inserted} reviews. Re-running this import will not add duplicates.`);
} finally {
  await db.$disconnect();
}
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
