import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <article className="max-w-prose space-y-3">
      <h1 className="font-heading text-3xl">Privacy policy</h1>
      <p>[Placeholder: the client must supply and approve this text before launch.]</p>
    </article>
  );
}
