import { BarChart3, PackageCheck, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { store } from "@/config/store";
import logoLight from "../../../../public/logo-light.png";
import logo from "../../../../public/logo.png";

export const metadata: Metadata = { title: "Sign in" };

const points = [
  [BarChart3, "Sales, orders and stock in one view"],
  [PackageCheck, "Payment proofs and new orders flagged for action"],
  [ShieldCheck, "Staff only. Sessions end after 12 hours"],
] as const;

export default function LoginPage() {
  return (
    <main className="admin grid flex-1 lg:grid-cols-[1.1fr_1fr]">
      <section className="on-dark relative hidden overflow-hidden bg-night p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="absolute inset-0 motion-safe:animate-[drift_14s_ease-in-out_infinite_alternate]">
          <span className="absolute -top-24 right-24 h-[140%] w-32 skew-x-[-24deg] bg-linear-to-b from-[#0B8A4F]/80 to-[#0B6E47]/20" />
          <span className="absolute -top-24 right-4 h-[140%] w-10 skew-x-[-24deg] bg-accent/50" />
        </div>
        <Image src={logoLight} alt={store.name} sizes="240px" preload className="relative h-14 w-auto self-start" />
        <div className="relative max-w-md">
          <h2 className="animate-[rise_700ms_var(--ease-out-soft)_both] font-heading text-4xl font-bold italic">Run the shop from one screen.</h2>
          <ul className="mt-8 space-y-4">
            {points.map(([Icon, text], i) => (
              <li key={text} className="flex animate-[rise_700ms_var(--ease-out-soft)_both] items-center gap-3 text-white/85" style={{ animationDelay: `${200 + i * 120}ms` }}>
                <span className="grid size-10 place-items-center rounded-xl bg-white/10"><Icon aria-hidden className="size-5 text-accent" /></span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-white/50">Licence {store.licence}</p>
      </section>

      <section className="grid place-items-center p-4 sm:p-8">
        <div className="w-full max-w-sm animate-[rise_600ms_var(--ease-out-soft)_both] rounded-2xl border bg-card p-6 shadow-raised sm:p-8">
          <Image src={logo} alt={store.name} sizes="220px" preload className="mb-6 h-12 w-auto lg:hidden" />
          <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
          <p className="mb-6 text-sm text-muted-foreground">Sign in to the {store.name} dashboard.</p>
          <LoginForm />
          <p className="mt-5 text-center text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">Back to the store</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
