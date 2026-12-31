"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useState } from "react";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper/types";
import "swiper/css";

const arrow =
  "absolute top-[35%] z-10 hidden size-12 place-items-center rounded-full bg-card shadow-raised ring-1 ring-black/5 transition hover:bg-accent disabled:pointer-events-none disabled:opacity-0 md:grid";

/** A swipeable row with arrow buttons. Each child, rendered on the server, becomes a slide. */
export function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = (s: SwiperInstance) => setEdge({ start: s.isBeginning, end: s.isEnd });

  return (
    <div className="relative">
      {/* Widths are set in CSS, so the row does not jump when Swiper starts. */}
      <Swiper
        modules={[A11y, Keyboard]}
        aria-label={label}
        wrapperTag="ul"
        slidesPerView="auto"
        slidesPerGroupAuto
        spaceBetween={12}
        breakpoints={{ 640: { spaceBetween: 16 } }}
        speed={700}
        grabCursor
        keyboard={{ onlyInViewport: true }}
        watchOverflow
        onSwiper={(s) => {
          setSwiper(s);
          update(s);
        }}
        onSlideChange={update}
        onReachEnd={update}
        onFromEdge={update}
        onResize={update}
        className="-mx-4! px-4! pt-2! pb-6!"
      >
        {Children.toArray(children).map((child, i) => (
          <SwiperSlide key={i} tag="li" className="h-auto! w-[62%]! sm:w-[38%]! md:w-[30%]! lg:w-[19%]!">
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
      <button type="button" className={`${arrow} -left-5`} disabled={edge.start} onClick={() => swiper?.slidePrev()} aria-label={`Scroll ${label} back`}>
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button type="button" className={`${arrow} -right-5`} disabled={edge.end} onClick={() => swiper?.slideNext()} aria-label={`Scroll ${label} forward`}>
        <ChevronRight className="size-5" aria-hidden />
      </button>
    </div>
  );
}
