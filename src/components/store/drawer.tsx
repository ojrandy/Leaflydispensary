"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sides = {
  left: "inset-y-0 left-0 w-full data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
  right: "inset-y-0 right-0 w-full max-w-md data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
};

/** A side panel with focus trapping. It closes when a link inside it is followed. */
export function Drawer({
  title,
  side,
  trigger,
  triggerClassName,
  triggerLabel,
  openEvent,
  children,
}: {
  title: string;
  side: keyof typeof sides;
  trigger: React.ReactNode;
  triggerClassName?: string;
  triggerLabel?: string;
  /** Window event that also opens the panel. */
  openEvent?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!openEvent) return;
    const show = () => setOpen(true);
    window.addEventListener(openEvent, show);
    return () => window.removeEventListener(openEvent, show);
  }, [openEvent]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={triggerClassName} aria-label={triggerLabel}>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className={cn(
            "fixed z-40 flex flex-col bg-background text-foreground shadow-raised transition-transform duration-300 ease-out-soft",
            sides[side],
          )}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <div className="flex items-center justify-between border-b px-4 py-3">
            <Dialog.Title className="font-heading text-2xl">{title}</Dialog.Title>
            <Dialog.Close className="rounded-lg p-2 hover:bg-muted" aria-label="Close">
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto p-4">{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
