import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

export type StrainType = "Indica" | "Sativa" | "Hybrid";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  producer: string;
  category: string;
  categorySlug: string;
  subcategory: string;
  subcategorySlug: string;
  strainType: StrainType | null;
  size: string | null;
  /** True when a vape's size was worked out from THC figures instead of its name. */
  sizeEstimated: boolean;
  packCount: number | null;
  description: string;
  thcMin: number | null;
  thcMax: number | null;
  cbdMin: number | null;
  cbdMax: number | null;
  medicalOnly: boolean;
  imageUrl: string | null;
  labelUrl: string | null;
  labReportUrl: string | null;
  /** YYYY-MM-DD */
  lastRegistered: string | null;
  needsReview: boolean;
}

export interface Category {
  name: string;
  slug: string;
  count: number;
  subcategories: { name: string; slug: string; count: number }[];
}

export interface ProductQuery {
  q?: string;
  category?: string;
  subcategory?: string;
  strain?: string;
  /** Only products registered on or after this YYYY-MM-DD date. */
  since?: string;
  includeNeedsReview?: boolean;
  page?: number;
  pageSize?: number;
}

export interface ProductPage {
  products: Product[];
  total: number;
  page: number;
  pageCount: number;
}

interface Store {
  products: Product[];
  bySlug: Map<string, Product>;
  searchText: Map<string, string>;
}

let store: Promise<Store> | undefined;

/** Reads the file once per server process, then serves from memory. */
function load(): Promise<Store> {
  store ??= readFile(path.join(process.cwd(), "data", "catalog", "products.json"), "utf8")
    .then((text) => {
      const products = JSON.parse(text) as Product[];
      return {
        products,
        bySlug: new Map(products.map((p) => [p.slug, p])),
        searchText: new Map(
          products.map((p) => [p.id, [p.name, p.brand, p.producer, p.category, p.subcategory, p.strainType].join(" ").toLowerCase()]),
        ),
      };
    })
    .catch((error: unknown) => {
      store = undefined; // let the next request retry
      throw error;
    });
  return store;
}

export async function getProducts(query: ProductQuery = {}): Promise<ProductPage> {
  const { products, searchText } = await load();
  const words = (query.q ?? "").toLowerCase().slice(0, 100).split(/\s+/).filter(Boolean);
  const strain = query.strain?.toLowerCase();

  const matches = products.filter(
    (p) =>
      (query.includeNeedsReview || !p.needsReview) &&
      (!query.category || p.categorySlug === query.category) &&
      (!query.subcategory || p.subcategorySlug === query.subcategory) &&
      (!strain || p.strainType?.toLowerCase() === strain) &&
      (!query.since || (p.lastRegistered ?? "") >= query.since) &&
      words.every((w) => searchText.get(p.id)?.includes(w)),
  );

  const pageSize = clamp(query.pageSize, 1, 100, 24);
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = clamp(query.page, 1, pageCount, 1);
  return { products: matches.slice((page - 1) * pageSize, page * pageSize), total: matches.length, page, pageCount };
}

export const getProduct = cache(async (slug: string): Promise<Product | null> => (await load()).bySlug.get(slug) ?? null);

/** Counts cover the products shown by default (needsReview ones are left out). */
export const getCategories = cache(async (): Promise<Category[]> => {
  const categories = new Map<string, Category>();
  for (const p of (await load()).products) {
    if (p.needsReview) continue;
    let c = categories.get(p.categorySlug);
    if (!c) categories.set(p.categorySlug, (c = { name: p.category, slug: p.categorySlug, count: 0, subcategories: [] }));
    c.count++;
    const sub = c.subcategories.find((s) => s.slug === p.subcategorySlug);
    if (sub) sub.count++;
    else c.subcategories.push({ name: p.subcategory, slug: p.subcategorySlug, count: 1 });
  }
  const list = [...categories.values()].sort((a, b) => b.count - a.count);
  for (const c of list) c.subcategories.sort((a, b) => b.count - a.count);
  return list;
});

type RawParams = Record<string, string | string[] | undefined>;

/** Turns URL search params into a safe query. Shared by the page and the API. */
export function parseQuery(params: RawParams): ProductQuery {
  const one = (key: string) => {
    const v = params[key];
    return (Array.isArray(v) ? v[0] : v)?.trim() || undefined;
  };
  const num = (key: string) => {
    const n = Number(one(key));
    return Number.isInteger(n) && n > 0 ? n : undefined;
  };
  const since = one("since");
  return {
    q: one("q"), category: one("category"), subcategory: one("subcategory"), strain: one("strain"),
    since: since && /^\d{4}-\d{2}-\d{2}$/.test(since) ? since : undefined,
    page: num("page"), pageSize: num("pageSize"),
  };
}

export function formatRange(min: number | null, max: number | null): string | null {
  if (min === null || max === null || max === 0) return null;
  return min === max ? `${max}%` : `${min}–${max}%`;
}

function clamp(value: number | undefined, min: number, max: number, fallback: number): number {
  return Math.min(max, Math.max(min, value ?? fallback));
}
