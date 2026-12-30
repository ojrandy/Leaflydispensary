import type { Metadata } from "next";
import { store } from "@/config/store";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className="max-w-prose space-y-3">
      <h1 className="font-heading text-3xl">About {store.name}</h1>
      <p>[Placeholder: the client&apos;s own description of the business and its licence details.]</p>
    </article>
  );
}
