export const sortOptions = {
  newest: "Newest",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
} as const;

export type Sort = keyof typeof sortOptions;

type Params = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

/** Reads untrusted shop query parameters into safe values. */
export function parseShopParams(params: Params) {
  const sort = first(params.sort);
  return {
    q: first(params.q).slice(0, 80),
    category: first(params.category).slice(0, 80),
    sort: (Object.hasOwn(sortOptions, sort) ? sort : "newest") as Sort,
  };
}

export function shopHref(params: { q?: string; category?: string; sort?: Sort }) {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  if (params.category) query.set("category", params.category);
  if (params.sort && params.sort !== "newest") query.set("sort", params.sort);
  return query.size ? `/shop?${query}` : "/shop";
}
