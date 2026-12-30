import type { Metadata } from "next";
import { store } from "@/config/store";

export const metadata: Metadata = { title: "Contact" };

const details = [
  ["Phone", store.phone],
  ["Email", store.email],
  ["Address", store.address],
  ["Hours", store.hours],
];

export default function ContactPage() {
  return (
    <article className="max-w-prose space-y-3">
      <h1 className="font-heading text-3xl">Contact us</h1>
      {details.map(([label, value]) => (
        <p key={label}><strong>{label}:</strong> {value || "[To be supplied]"}</p>
      ))}
    </article>
  );
}
