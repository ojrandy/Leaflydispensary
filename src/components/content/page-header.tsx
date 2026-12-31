import Link from "next/link";
import { Leaf } from "@/components/art/leaf";

export function Breadcrumbs({ trail }: { trail: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap gap-x-2">
        {[{ href: "/", label: "Home" }, ...trail].map((step, i) => (
          <li key={step.label} className="flex gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {step.href ? <Link href={step.href} className="hover:underline">{step.label}</Link> : <span aria-current="page">{step.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ title, summary }: { title: string; summary: string }) {
  return (
    <header className="on-dark relative overflow-hidden rounded-3xl bg-linear-to-br from-night to-[#24573B] px-6 py-10 text-white sm:px-10">
      <Leaf className="absolute -top-8 right-6 h-56 rotate-[24deg] text-white/10" />
      <h1 className="relative font-heading text-3xl sm:text-5xl">{title}</h1>
      <p className="relative mt-3 max-w-xl text-white/85">{summary}</p>
    </header>
  );
}
