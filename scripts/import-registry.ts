// Loads a selection from data/catalog/products.json into the store, with local pictures.
// Usage: npx tsx scripts/import-registry.ts
// Loads the products listed in data/registry-images/selection.json, using the pictures
// saved beside it. Safe to run again: it only adds products not yet in the database.
// Prices and stock are invented (the source has neither). The client must replace them.
import "dotenv/config";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { db } from "../src/lib/db";
import type { ImportRow } from "../src/lib/product-import";
import { applyImport, attachImage, findExistingSkus } from "../src/server/import";

type Source = {
  id: string; name: string; brand: string | null; producer: string; category: string;
  subcategory: string; strainType: string | null; size: string | null; packCount: number | null; description: string;
  thcMax: number | null; cbdMax: number | null;
};

// Whole currency units. Every price ends up between 250 and 750.
const BASE: Record<string, number> = {
  Flower: 300, "Pre-rolls": 250, Vapes: 380, Cartridges: 360, Edibles: 260, Concentrates: 420, Topicals: 290,
};
const shopCategory = (p: Source) => (p.subcategory === "Cartridges" ? "Cartridges" : p.category);
const CACHE = path.join("data", "registry-images");

const hash = (text: string) => createHash("sha256").update(text).digest().readUInt32BE(0);

function price(p: Source) {
  const grams = Number(/([\d.]+)\s*g\b/i.exec(p.size ?? "")?.[1]) || 1;
  const size = Math.min(grams, 14) * 20 + Math.min(p.packCount ?? 1, 10) * 8;
  const value = BASE[shopCategory(p)] + size + (hash(p.id) % 17) * 5;
  return Math.min(750, Math.max(250, Math.round(value / 5) * 5)) * 100;
}

async function main() {
  const all: Source[] = JSON.parse(await readFile(path.join("data", "catalog", "products.json"), "utf8"));
  const selected = new Set<string>(JSON.parse(await readFile(path.join(CACHE, "selection.json"), "utf8")));
  const chosen = all.filter((p) => selected.has(p.id));

  const featured = new Set(
    Object.keys(BASE).flatMap((c) => chosen.filter((p) => p.category === c).slice(0, 2).map((p) => p.id)),
  );
  const rows: ImportRow[] = chosen.map((p, index) => {
    const type = p.strainType?.toUpperCase();
    return {
      line: index + 2,
      sku: p.id,
      name: p.name.slice(0, 100),
      category: shopCategory(p),
      brand: (p.brand ?? p.producer).slice(0, 60),
      strainType: type === "INDICA" || type === "SATIVA" || type === "HYBRID" ? type : "NONE",
      unit: p.size?.slice(0, 30) ?? null,
      thc: p.thcMax,
      cbd: p.cbdMax,
      price: price(p),
      stock: 10 + (hash(`${p.id}stock`) % 31),
      featured: featured.has(p.id),
      active: true,
      imageFiles: [`${p.id.toLowerCase()}.webp`],
      description: p.description.slice(0, 3000),
    };
  });

  const existing = await findExistingSkus(rows.map((r) => r.sku));
  const added = rows.filter((r) => !existing.has(r.sku));
  console.log(await applyImport(added));
  for (const name of added.flatMap((row) => row.imageFiles!)) {
    await attachImage(new File([await readFile(path.join(CACHE, name))], name));
  }

  // Cartridges imported earlier under Vapes move to their own category.
  const cartridges = await db.category.findUnique({ where: { slug: "cartridges" } });
  if (cartridges) {
    const moved = await db.product.updateMany({
      where: {
        sku: { in: rows.filter((r) => r.category === "Cartridges").map((r) => r.sku) },
        categoryId: { not: cartridges.id },
      },
      data: { categoryId: cartridges.id },
    });
    console.log(`Moved ${moved.count} to Cartridges.`);
  }
  // The ten placeholder demo products make way for these.
  const hidden = await db.product.updateMany({
    where: { sku: { startsWith: "KD-" } },
    data: { active: false, featured: false },
  });
  console.log(`Added ${added.length} products with pictures. Hid ${hidden.count} demo products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
