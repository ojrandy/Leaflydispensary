"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const arrow =
  "absolute top-[35%] z-10 hidden size-12 place-items-center rounded-full bg-card shadow-raised ring-1 ring-black/5 transition-colors hover:bg-accent md:grid";

/** A swipeable row with arrow buttons. Children are list items rendered on the server. */
export function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div className="relative">
      <ul
        ref={list}
        aria-label={label}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-2 pb-6 [scrollbar-width:none] sm:gap-4 [&>li]:w-[62%] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[38%] md:[&>li]:w-[30%] lg:[&>li]:w-[19%]"
      >
        {children}
      </ul>
      <button type="button" className={`${arrow} -left-5`} onClick={() => move(-1)} aria-label={`Scroll ${label} back`}>
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button type="button" className={`${arrow} -right-5`} onClick={() => move(1)} aria-label={`Scroll ${label} forward`}>
        <ChevronRight className="size-5" aria-hidden />
      </button>
    </div>
  );
}
