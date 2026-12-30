// Demo data for development, loaded through the same importer the dashboard uses.
// Replace with the client's products before launch.
import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { store } from "../src/config/store";
import { db } from "../src/lib/db";
import { parseProducts } from "../src/lib/product-import";
import { applyImport, attachImage } from "../src/server/import";

async function main() {
  const csv = await readFile(path.join("docs", "demo-products.csv"), "utf8");
  const parsed = parseProducts(csv, store.currency);
  if (!parsed.ok) throw new Error(parsed.message);
  if (parsed.rejected.length) throw new Error(JSON.stringify(parsed.rejected));

  const { created, updated } = await applyImport(parsed.rows);
  for (const name of parsed.rows.flatMap((row) => row.imageFiles ?? [])) {
    const bytes = await readFile(path.join("prisma", "demo-images", name));
    await attachImage(new File([bytes], name));
  }
  console.log(`Demo products: ${created} created, ${updated} updated.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
