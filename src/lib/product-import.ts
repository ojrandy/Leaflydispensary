import { parsePrice, priceToInput, slugify } from "./admin";
import { parseCsv, toCsv, unguard } from "./csv";
import { sizesToText, summarise, parseSizes, type Size } from "./variants";
import { imageFileName, isStrainType, parseList, type StrainType } from "./product-fields";

export const COLUMNS = [
  "sku", "name", "category", "brand", "strain_type", "thc", "cbd", "unit", "price",
  "sale_price", "stock", "sizes", "effects", "flavours", "featured", "active", "images", "description",
] as const;

type Column = (typeof COLUMNS)[number];

const REQUIRED: Column[] = ["sku", "name", "category", "price", "stock"];

export const MAX_CSV_BYTES = 1024 * 1024;
export const MAX_CSV_ROWS = 2000;

/** Optional fields are undefined when the file has no such column, which leaves them unchanged. */
export type ImportRow = {
  line: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  brand?: string | null;
  strainType?: StrainType;
  thc?: number | null;
  cbd?: number | null;
  unit?: string | null;
  salePrice?: number | null;
  effects?: string[];
  flavours?: string[];
  featured?: boolean;
  active?: boolean;
  imageFiles?: string[];
  description?: string;
  /** Sizes of the product; when present, price and stock are taken from them. */
  sizes?: Size[];
};

export type Rejection = { line: number; sku: string; reason: string };

export type ParsedImport =
  | { ok: false; message: string }
  | { ok: true; rows: ImportRow[]; rejected: Rejection[] };

class RowError extends Error {}

const fail = (reason: string): never => {
  throw new RowError(reason);
};

function text(value: string, max: number, label: string) {
  return value.length > max ? fail(`${label} is longer than ${max} characters`) : value;
}

function flag(value: string, label: string) {
  const v = value.toLowerCase();
  if (v === "") return undefined;
  if (["true", "yes", "1"].includes(v)) return true;
  if (["false", "no", "0"].includes(v)) return false;
  return fail(`${label} must be true or false`);
}

function percent(value: string, label: string) {
  if (value === "") return null;
  const n = /^\d{1,3}(\.\d+)?$/.test(value) ? Number(value) : NaN;
  return n >= 0 && n <= 100 ? n : fail(`${label} must be a number from 0 to 100`);
}

export function parseProducts(csv: string, currency: string): ParsedImport {
  let table: string[][];
  try {
    table = parseCsv(csv);
  } catch (error) {
    return { ok: false, message: (error as Error).message };
  }

  const header = table[0]?.map((h) => h.trim().toLowerCase()) ?? [];
  const missing = REQUIRED.filter((column) => !header.includes(column));
  if (missing.length) return { ok: false, message: `Missing columns: ${missing.join(", ")}` };
  if (table.length === 1) return { ok: false, message: "The file has no products." };
  if (table.length - 1 > MAX_CSV_ROWS) {
    return { ok: false, message: `The file has more than ${MAX_CSV_ROWS} rows.` };
  }

  const rows: ImportRow[] = [];
  const rejected: Rejection[] = [];
  const seen = new Set<string>();

  table.slice(1).forEach((cells, index) => {
    const line = index + 2;
    const has = (column: Column) => header.includes(column);
    const get = (column: Column) => unguard(cells[header.indexOf(column)]?.trim() ?? "").trim();
    const sku = get("sku");

    try {
      if (!sku) fail("sku is empty");
      text(sku, 60, "sku");
      if (seen.has(sku)) fail("sku appears more than once in the file");

      const name = text(get("name"), 100, "name");
      if (name.length < 2) fail("name is missing");
      const category = text(get("category"), 60, "category");
      if (!slugify(category)) fail("category is missing");
      const price = parsePrice(get("price"), currency) ?? fail("price is not a valid amount");
      if (!/^\d{1,6}$/.test(get("stock"))) fail("stock must be a whole number");

      const row: ImportRow = { line, sku, name, category, price, stock: Number(get("stock")) };

      if (has("sizes")) {
        const list = parseSizes(get("sizes"), currency, row.stock);
        if (!list.ok) fail(list.message);
        else if (list.sizes.length > 0) {
          row.sizes = list.sizes;
          Object.assign(row, summarise(list.sizes));
        } else row.sizes = [];
      }
      if (has("brand")) row.brand = text(get("brand"), 60, "brand") || null;
      if (has("unit")) row.unit = text(get("unit"), 30, "unit") || null;
      if (has("strain_type")) {
        const type = get("strain_type").toUpperCase() || "NONE";
        row.strainType = isStrainType(type) ? type : fail("strain_type must be indica, sativa, hybrid or none");
      }
      if (has("thc")) row.thc = percent(get("thc"), "thc");
      if (has("cbd")) row.cbd = percent(get("cbd"), "cbd");
      if (has("sale_price")) {
        const value = get("sale_price");
        row.salePrice = value === "" ? null : (parsePrice(value, currency) ?? fail("sale_price is not a valid amount"));
        if (row.salePrice !== null && row.salePrice >= price) fail("sale_price must be lower than price");
      }
      if (has("effects")) row.effects = parseList(get("effects"));
      if (has("flavours")) row.flavours = parseList(get("flavours"));
      if (has("featured")) row.featured = flag(get("featured"), "featured");
      if (has("active")) row.active = flag(get("active"), "active");
      if (has("images")) {
        const files = get("images").split(";").map((f) => f.trim().toLowerCase()).filter(Boolean);
        const bad = files.find((f) => !imageFileName.test(f));
        if (bad) fail(`"${bad.slice(0, 60)}" is not an image file name (jpg, png or webp, no folders or links)`);
        row.imageFiles = [...new Set(files)].slice(0, 8);
      }
      if (has("description")) row.description = text(get("description"), 3000, "description");

      seen.add(sku);
      rows.push(row);
    } catch (error) {
      if (!(error instanceof RowError)) throw error;
      rejected.push({ line, sku, reason: error.message });
    }
  });

  return { ok: true, rows, rejected };
}

export type ExportProduct = Omit<Required<ImportRow>, "line" | "sku" | "category" | "sizes"> & {
  variants: Size[];
  sku: string | null;
  category: { name: string };
};

export function productsToCsv(products: ExportProduct[], currency: string) {
  const money = (amount: number | null) => (amount === null ? "" : priceToInput(amount, currency));
  return toCsv([
    [...COLUMNS],
    ...products.map((p) => [
      p.sku ?? "",
      p.name,
      p.category.name,
      p.brand ?? "",
      p.strainType.toLowerCase(),
      p.thc?.toString() ?? "",
      p.cbd?.toString() ?? "",
      p.unit ?? "",
      money(p.price),
      money(p.salePrice),
      String(p.stock),
      sizesToText(p.variants, currency).replaceAll("\n", "||"),
      p.effects.join(";"),
      p.flavours.join(";"),
      String(p.featured),
      String(p.active),
      p.imageFiles.join(";"),
      p.description,
    ]),
  ]);
}
