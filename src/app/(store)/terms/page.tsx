import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms and returns" };

export default function TermsPage() {
  return (
    <article className="max-w-prose space-y-3">
      <h1 className="font-heading text-3xl">Terms and returns</h1>
      <p>[Placeholder: the client must supply and approve this text before launch.]</p>
    </article>
  );
}
