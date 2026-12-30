// Usage: node scripts/convert-catalog.mjs path/to/products.json
// Turns the catalogue's products.json into the compact files the app reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const src = process.argv[2];
if (!src) { console.error("Usage: node scripts/convert-catalog.mjs path/to/products.json"); process.exit(1); }
const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/&/g, " and ").replace(/['\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70).replace(/-$/, "");

const { products } = JSON.parse(readFileSync(src, "utf8"));
const out = products.map((p) => ({
  id: p.product_id,
  slug: `${slugify(p.name) || "product"}-${p.product_id.slice(3).toLowerCase()}`,
  name: p.name, brand: p.brand, producer: p.producer,
  category: p.category, categorySlug: slugify(p.category),
  subcategory: p.subcategory, subcategorySlug: slugify(p.subcategory),
  strainType: p.strain_type, size: p.size, sizeEstimated: p.size_source === "calculated", packCount: p.pack_count,
  description: p.description,
  thcMin: p.total_thc_min, thcMax: p.total_thc_max, cbdMin: p.total_cbd_min, cbdMax: p.total_cbd_max,
  medicalOnly: p.market === "Medical Marijuana Only",
  imageUrl: p.image_url, labelUrl: p.label_url, labReportUrl: p.lab_report_url,
  lastRegistered: p.last_registered, needsReview: p.review_reason.length > 0,
})).sort((a, b) => (b.lastRegistered ?? "").localeCompare(a.lastRegistered ?? "") || a.name.localeCompare(b.name));

if (new Set(out.map((p) => p.slug)).size !== out.length) throw new Error("Duplicate slugs");
mkdirSync("data/catalog", { recursive: true });
writeFileSync("data/catalog/products.json", JSON.stringify(out));
console.log(`Wrote ${out.length} products to data/catalog/products.json`);
