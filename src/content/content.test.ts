import { describe, expect, it } from "vitest";
import { articles } from "./blog";
import { existsSync } from "node:fs";
import { photos } from "./blog/photos";
import { pages } from "./pages";

const categories = ["flower", "pre-rolls", "vapes", "cartridges", "edibles", "concentrates", "topicals"];
const known = new Set([
  "/", "/shop", "/about", "/contact", "/faq", "/blog", "/directory",
  ...categories.map((c) => `/shop/${c}`),
  ...["indica", "sativa", "hybrid"].map((s) => `/shop?strain=${s}`),
  ...Object.keys(pages).map((p) => `/${p}`),
  ...articles.map((a) => `/blog/${a.slug}`),
]);

describe("content", () => {
  it("has more than 50 articles with their own addresses", () => {
    expect(articles.length).toBeGreaterThan(50);
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
  });

  it("gives every article its own credited photo", () => {
    const missing = articles.filter((a) => !photos[a.slug]?.creator || !existsSync(`public/photos/blog/${a.slug}.webp`));
    expect(missing.map((a) => a.slug)).toEqual([]);
  });

  it("has substantial articles", () => {
    const short = articles.filter((a) => a.body.split(/\s+/).length < 250).map((a) => a.slug);
    expect(short).toEqual([]);
  });

  it("links only to pages that exist", () => {
    const bodies = [...articles.map((a) => a.body), ...Object.values(pages).map((p) => p.body)];
    const links = bodies.flatMap((body) => [...body.matchAll(/\]\(([^)]*)\)/g)].map((m) => m[1]));
    expect(links.filter((link) => !link.startsWith("https://") && !known.has(link))).toEqual([]);
  });
});
