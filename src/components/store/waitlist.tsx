"use client";

import { useActionState } from "react";
import { store } from "@/config/store";
import { holidayActive } from "@/lib/discounts";
import { joinWaitlist } from "@/server/waitlist";

const input = "h-12 w-full rounded-full border border-white/20 bg-white/10 px-5 outline-none placeholder:text-white/60 focus:border-accent";

export function Waitlist() {
  const [result, action, pending] = useActionState(joinWaitlist, null);
  const { code, percent } = store.offers.waitlist;
  const { holiday } = store.offers;

  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="on-dark grid scroll-mt-40 items-center gap-8 rounded-3xl bg-night px-6 py-10 text-white sm:px-10 md:grid-cols-2">
      <div data-reveal="left">
        <p className="text-xs font-semibold tracking-widest text-accent uppercase">Waiting list</p>
        <h2 id="waitlist-title" className="mt-2 font-heading text-3xl sm:text-4xl">Join the list, get {percent}% off</h2>
        <p className="mt-3 text-white/80">
          Sign up for news on new arrivals and offers. You get a discount code to enter at checkout.
        </p>
      </div>
      <div data-reveal="right">
        {result?.ok ? (
          <div role="status" className="rounded-2xl border border-accent/50 p-6 text-center">
            <p className="font-semibold">{result.message}</p>
            <p className="mt-3 text-sm text-white/70">Your code</p>
            <p className="mt-1 font-heading text-4xl tracking-wider text-accent">{code}</p>
            <p className="mt-3 text-sm text-white/70">
              Only one discount applies per order: the best one.
              {holidayActive() && ` Until ${holiday.endLabel}, the ${holiday.percent}% ${holiday.name} is better, so keep this code for later.`}
            </p>
          </div>
        ) : (
          <form action={action} className="space-y-3">
            <input name="name" aria-label="Your name (optional)" placeholder="Your name (optional)" autoComplete="name" className={input} />
            <input name="email" type="email" required aria-label="Email" placeholder="Email" autoComplete="email" className={input} />
            <label className="flex items-start gap-2 text-sm text-white/80">
              <input type="checkbox" name="consent" required className="mt-1" />
              Email me news and offers from {store.name}. I can ask to be removed at any time.
            </label>
            {result && <p role="alert" className="text-sm font-semibold text-accent">{result.message}</p>}
            <button type="submit" disabled={pending} className="h-12 w-full rounded-full bg-accent font-semibold text-accent-foreground hover:brightness-110 disabled:opacity-70">
              {pending ? "Joining…" : "Join the waiting list"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
