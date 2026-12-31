"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Fades content up, once, as it is first scrolled to. Server components only add
 * attributes: `data-reveal` for one element, `data-reveal-group` for its children.
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export function ScrollReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const targets = gsap.utils.toArray<HTMLElement>("[data-reveal], [data-reveal-group] > *", root.current);
        // Anything already on screen stays put, so nothing blinks out after loading.
        const below = targets.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
        gsap.set(below, { opacity: 0, y: 20 });
        ScrollTrigger.batch(below, {
          start: "top 92%",
          once: true,
          onEnter: (elements) =>
            gsap.to(elements, {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: "power1.out",
              // Hands transforms back to the hover effects.
              clearProps: "transform,translate,rotate,scale,opacity",
            }),
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
