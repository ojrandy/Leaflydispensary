import { store } from "../config/store";
import { currentPrice } from "./pricing";
import { isStrainType } from "./product-fields";

export const sortOptions = {
  newest: "Newest",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
} as const;

export type Sort = keyof typeof sortOptions;

export const PAGE_SIZE = 24;
export const thcSteps = [10, 15, 20, 25] as const;

/** Strain values as they appear in the address bar. */
export const strainSlugs = ["indica", "sativa", "hybrid"] as const;
export type StrainSlug = (typeof strainSlugs)[number];

export type ShopParams = {
  q: string;
  category: string;
  strain: StrainSlug | "";
  brand: string;
  effect: string;
  /** Lowest THC percentage, or 0 for any. */
  thc: number;
  /** Price bounds in whole currency units, or null for none. */
  min: number | null;
  max: number | null;
  deals: boolean;
  sort: Sort;
  page: number;
};

type Query = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

const wholeNumber = (text: string) => (/^\d{1,6}$/.test(text) ? Number(text) : null);

/** Reads untrusted shop query parameters into safe values. */
export function parseShopParams(query: Query): ShopParams {
  const text = (key: string) => first(query[key]).slice(0, 80);
  const sort = text("sort");
  const strain = text("strain").toLowerCase();
  const thc = wholeNumber(text("thc"));

  return {
    q: text("q"),
    category: text("category"),
    strain: isStrainType(strain.toUpperCase()) && strain !== "none" ? (strain as StrainSlug) : "",
    brand: text("brand"),
    effect: text("effect"),
    thc: thcSteps.find((step) => step === thc) ?? 0,
    min: wholeNumber(text("min")),
    max: wholeNumber(text("max")),
    deals: text("deals") === "1",
    sort: (Object.hasOwn(sortOptions, sort) ? sort : "newest") as Sort,
    page: Math.max(1, wholeNumber(text("page")) ?? 1),
  };
}

export function shopHref({ category, ...params }: Partial<ShopParams>) {
  const path = category ? `/shop/${encodeURIComponent(category)}` : "/shop";
  const query = new URLSearchParams();
  for (const key of ["q", "strain", "brand", "effect", "thc", "min", "max"] as const) {
    const value = params[key];
    // Zero means "any" for THC but is a real price bound.
    if (value === undefined || value === null || value === "" || (key === "thc" && value === 0)) continue;
    query.set(key, String(value));
  }
  if (params.deals) query.set("deals", "1");
  if (params.sort && params.sort !== "newest") query.set("sort", params.sort);
  if (params.page && params.page > 1) query.set("page", String(params.page));
  return query.size ? `${path}?${query}` : path;
}

/** Filters that narrow the list, not counting category, search or sort. */
export function activeFilterCount(p: ShopParams) {
  return [p.strain, p.brand, p.effect, p.thc, p.min !== null, p.max !== null, p.deals].filter(Boolean).length;
}

/** How many of the currency's smallest units make one whole unit. */
function minorUnits(currency = store.currency) {
  const format = new Intl.NumberFormat("en", { style: "currency", currency });
  return 10 ** (format.resolvedOptions().maximumFractionDigits ?? 2);
}

type Priced = { id: string; price: number; salePrice: number | null };

/**
 * Applies what the database cannot: the price range and price order both use what the
 * customer actually pays. `rows` must arrive newest first.
 */
export function arrangePage(rows: Priced[], params: Pick<ShopParams, "min" | "max" | "sort" | "page">) {
  const unit = minorUnits();
  const matches = rows.filter((row) => {
    const price = currentPrice(row);
    if (params.min !== null && price < params.min * unit) return false;
    return params.max === null || price <= params.max * unit;
  });

  if (params.sort !== "newest") {
    const direction = params.sort === "price-asc" ? 1 : -1;
    matches.sort((a, b) => direction * (currentPrice(a) - currentPrice(b)));
  }

  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const page = Math.min(pages, params.page);
  return {
    ids: matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((row) => row.id),
    total: matches.length,
    page,
    pages,
  };
}
