// Imports docs/premiuminsane-products.csv and its pictures through the dashboard importer.
// Run: npx tsx --conditions=react-server scripts/import-premium.ts
import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { store } from "../src/config/store";
import { db } from "../src/lib/db";
import { parseProducts } from "../src/lib/product-import";
import { applyImport, attachImage } from "../src/server/import";
import { removeImage } from "../src/server/uploads";

async function main() {
  const csv = await readFile(path.join("docs", "premiuminsane-products.csv"), "utf8");
  const parsed = parseProducts(csv, store.currency);
  if (!parsed.ok) throw new Error(parsed.message);
  if (parsed.rejected.length) throw new Error(JSON.stringify(parsed.rejected, null, 1));

  // Start from clean pictures, so a re-run with new photos never leaves the old ones behind.
  const old = await db.productImage.findMany({ where: { product: { sku: { in: parsed.rows.map((r) => r.sku) } } } });
  await db.productImage.deleteMany({ where: { id: { in: old.map((image) => image.id) } } });
  for (const image of old) await removeImage(image.path);

  const { created, updated } = await applyImport(parsed.rows);
  let pictures = 0;
  for (const name of parsed.rows.flatMap((row) => row.imageFiles ?? [])) {
    const bytes = await readFile(path.join("prisma", "premium-images", name));
    pictures += await attachImage(new File([bytes], name));
  }
  console.log(`${created} created, ${updated} updated, ${pictures} pictures attached.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
