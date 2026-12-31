"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Gift, X } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { store } from "@/config/store";

const KEY = "holiday-offer-seen";
const never = () => () => {};

/** Shown once per visit, after the age check. */
export function OfferPopup() {
  const seen = useSyncExternalStore(never, () => sessionStorage.getItem(KEY) !== null, () => true);
  const [closed, setClosed] = useState(false);
  const { name, percent, endLabel } = store.offers.holiday;

  function close() {
    sessionStorage.setItem(KEY, "1");
    setClosed(true);
  }

  return (
    <Dialog.Root open={!seen && !closed} onOpenChange={(open) => !open && close()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="on-dark fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-accent/40 bg-night p-8 text-center text-white shadow-2xl transition-[opacity,scale] duration-300 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
          <Dialog.Close aria-label="Close offer" className="absolute top-3 right-3 rounded-full p-2 hover:bg-white/10">
            <X className="size-5" aria-hidden />
          </Dialog.Close>
          <Gift className="mx-auto size-12 text-accent" aria-hidden />
          <Dialog.Title className="mt-3 text-xs font-semibold tracking-[0.25em] text-accent uppercase">{name}</Dialog.Title>
          <p className="mt-3 font-heading text-6xl">{percent}% off</p>
          <Dialog.Description className="mt-3 text-white/80">
            Every order, taken off automatically at checkout until {endLabel}. Delivery fees are not discounted.
          </Dialog.Description>
          <Link href="/shop" onClick={close} className="mt-6 flex h-12 items-center justify-center rounded-full bg-accent font-semibold text-accent-foreground hover:brightness-110">
            Shop the offer
          </Link>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
