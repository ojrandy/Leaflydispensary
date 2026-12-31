"use client";

import { Children, useEffect, useState } from "react";

/** Rotating banners that pause on hover or focus. Slides are rendered on the server and only one is reachable at a time. */
export function HeroSlider({ children }: { children: React.ReactNode }) {
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearTimeout(timer);
  }, [index, held, slides.length]);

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
    </section>
  );
}
