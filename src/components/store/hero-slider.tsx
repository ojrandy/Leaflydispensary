"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Children, useEffect, useState } from "react";

const control = "grid size-10 place-items-center rounded-full bg-black/30 text-white backdrop-blur hover:bg-black/50";

/** Rotating banners. Slides are rendered on the server and only one is reachable at a time. */
export function HeroSlider({ children }: { children: React.ReactNode }) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const go = (next: number) => setIndex((next + slides.length) % slides.length);

  useEffect(() => {
    if (!playing || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearTimeout(timer);
  }, [index, playing, held, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="on-dark relative mx-[calc(50%-50vw)] -mt-6 overflow-hidden bg-night"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {/* Slides share one grid cell and cross-fade. */}
      <div className="grid">
        {slides.map((slide, i) => (
          <div
            key={i}
            inert={i !== index}
            data-active={i === index}
            className={`col-start-1 row-start-1 grid min-w-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-4 mx-auto flex max-w-[1200px] items-center justify-between px-4">
        <div className="flex">
          {slides.map((_, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={`Show banner ${i + 1}`} aria-current={i === index} className="group grid h-10 place-items-center px-1">
              <span className="block h-1.5 w-5 rounded-full bg-white/40 transition-all duration-300 group-aria-[current=true]:w-10 group-aria-[current=true]:bg-accent" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={control} onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause banners" : "Play banners"}>
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <button type="button" className={control} onClick={() => go(index - 1)} aria-label="Previous banner">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={control} onClick={() => go(index + 1)} aria-label="Next banner">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
