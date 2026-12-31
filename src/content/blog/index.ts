import { concentrates } from "./concentrates";
import { edibles } from "./edibles";
import { flower } from "./flower";
import { guides } from "./guides";
import { preRolls } from "./pre-rolls";
import { strains } from "./strains";
import { addLinks } from "./links";
import type { Post } from "./types";
import { vapes } from "./vapes";

export const topics = {
  flower: { name: "Flower", icon: "flower", categories: ["flower"] },
  "pre-rolls": { name: "Pre-rolls", icon: "pre-rolls", categories: ["pre-rolls"] },
  vapes: { name: "Vapes and cartridges", icon: "cartridges", categories: ["cartridges", "vapes"] },
  edibles: { name: "Edibles", icon: "edibles", categories: ["edibles"] },
  concentrates: { name: "Concentrates and topicals", icon: "concentrates", categories: ["concentrates", "topicals"] },
  strains: { name: "Strains and choosing", icon: "flower", categories: [] as string[] },
  guides: { name: "Buying and safety", icon: "", categories: [] as string[] },
} as const;

export type Topic = keyof typeof topics;
export type Article = Post & { topic: Topic; minutes: number };

const byTopic: Record<Topic, Post[]> = {
  flower, "pre-rolls": preRolls, vapes, edibles, concentrates, strains, guides,
};

export const articles: Article[] = (Object.keys(byTopic) as Topic[]).flatMap((topic) =>
  byTopic[topic].map((post) => ({
    ...post,
    body: addLinks(post.body, `/blog/${post.slug}`),
    topic,
    minutes: Math.max(1, Math.round(post.body.split(/\s+/).length / 200)),
  })),
);

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articlesForCategory = (category: string, limit = 3) =>
  articles.filter((a) => (topics[a.topic].categories as readonly string[]).includes(category)).slice(0, limit);
