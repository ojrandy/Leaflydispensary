"use client";

import { Children, useEffect, useState } from "react";

/** Rotating banners that pause while a keyboard user is on them. Slides are rendered on the server and only one is reachable at a time. */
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
      // Not on hover: the banner fills the screen, so a resting mouse would stop it for good.
      onFocus={(event) => setHeld(event.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
    >
      {/* Slides share one grid cell and cross-fade. */}
      <div className="grid">
        {slides.map((slide, i) => (
          <div
            key={i}
            inert={i !== index}
            data-active={i === index}
            className={`col-start-1 row-start-1 grid min-w-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            {slide}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-3 flex justify-center">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show slide ${i + 1} of ${slides.length}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="group grid size-8 place-items-center"
          >
            <span className="h-2 w-2 rounded-full bg-white/50 transition-all group-aria-current:w-6 group-aria-current:bg-accent" />
          </button>
        ))}
      </div>
    </section>
  );
}
