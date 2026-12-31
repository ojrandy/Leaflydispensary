"use client";

import { useState } from "react";
import { Leaf } from "@/components/art/leaf";
import { Button } from "@/components/ui/button";
import { store } from "@/config/store";
import { confirmAge } from "@/server/age";

export function AgeGate() {
  const [declined, setDeclined] = useState(false);

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="age-title"
      aria-describedby="age-text"
      className="on-dark fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-linear-to-br from-night to-[#24573B] p-4"
    >
      <Leaf className="pointer-events-none fixed -top-16 -left-20 h-96 rotate-[-30deg] text-white/10" />
      <Leaf className="pointer-events-none fixed -right-24 -bottom-20 h-112 rotate-[25deg] text-white/10" />
      <div className="relative w-full max-w-sm rounded-3xl bg-card p-8 text-center shadow-2xl">
        <Leaf className="mx-auto mb-3 h-20 text-leaf" />
        <h2 id="age-title" className="font-heading text-2xl text-primary">
          {declined ? "Sorry, you cannot enter" : `Are you ${store.minimumAge} or older?`}
        </h2>
        <p id="age-text" className="mt-2 text-sm text-muted-foreground">
          {declined
            ? `${store.name} is only for adults aged ${store.minimumAge} and over.`
            : `You must be ${store.minimumAge} or older to enter ${store.name}. Accept to confirm your age.`}
        </p>
        {declined ? (
          <div className="mt-6 space-y-3">
            <a href="https://www.google.com" className="flex h-11 items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground">
              Leave this site
            </a>
            <button type="button" onClick={() => setDeclined(false)} className="text-sm text-foreground underline">
              I chose that by mistake
            </button>
          </div>
        ) : (
          <form action={confirmAge} className="mt-6 space-y-3">
            <Button type="submit" className="h-11 w-full">
              Accept: I am {store.minimumAge} or older
            </Button>
            <Button type="button" variant="outline" className="h-11 w-full text-foreground" onClick={() => setDeclined(true)}>
              Decline
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
