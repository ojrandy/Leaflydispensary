"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Where an element starts before it slides into place. "up" means it comes from above.
const from: Record<string, gsap.TweenVars> = {
  up: { y: -130 },
  down: { y: 130 },
  left: { x: -220 },
  right: { x: 220 },
  zoom: { y: 0 },
};

/**
 * Slides content in as it is scrolled to. Server components only add attributes:
 * `data-reveal="left"` for one element, `data-reveal-group="left down right"` for its
 * children, which take the directions in turn.
 * Without JavaScript, or with reduced motion, everything is simply visible.
 */
export function ScrollReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const items: [HTMLElement, string][] = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", root.current)
          .map((el) => [el, el.dataset.reveal!]);

        for (const group of gsap.utils.toArray<HTMLElement>("[data-reveal-group]", root.current)) {
          const directions = group.dataset.revealGroup!.split(" ");
          Array.from(group.children).forEach((child, i) => items.push([child as HTMLElement, directions[i % directions.length]]));
        }

        const targets = items.map(([el]) => el);
        const direction = new Map(items);
        const hide = (elements: Element[]) => {
          for (const el of elements) {
            gsap.killTweensOf(el);
            gsap.set(el, { opacity: 0, scale: 0.85, ...from[direction.get(el as HTMLElement)!] });
          }
        };
        // Elements that arrive together enter one after another. Each has its own tween,
        // so hiding one reliably cancels it.
        const show = (elements: Element[]) =>
          elements.forEach((el, i) =>
            gsap.to(el, {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 1.1,
              delay: Math.min(i * 0.15, 0.8),
              ease: "power4.out",
              overwrite: true,
              // Hands transforms back to the hover effects.
              clearProps: "transform,translate,rotate,scale,opacity",
            }),
          );
        // Positions are measured where the element rests, not where it is waiting.
        const rest = (self: ScrollTrigger) => Number(gsap.getProperty(self.trigger!, "y"));

        // Anything already on screen stays put, so nothing blinks out after loading.
        hide(
          targets.filter((el) => {
            const box = el.getBoundingClientRect();
            return box.top > window.innerHeight * 0.9 || box.bottom < 0;
          }),
        );

        // A long jump can report "entered" for something already scrolled past, so check before playing.
        const onScreen = (el: Element) => {
          const box = el.getBoundingClientRect();
          const top = box.top - Number(gsap.getProperty(el, "y"));
          return top < window.innerHeight && top + box.height > 0;
        };
        const waiting = new Set<Element>();
        const flush = gsap
          .delayedCall(0.1, () => {
            show([...waiting].filter(onScreen));
            waiting.clear();
          })
          .pause();

        for (const el of targets) {
          const enter = () => {
            if (!waiting.size) flush.restart(true);
            waiting.add(el);
          };
          const leave = () => {
            waiting.delete(el);
            hide([el]);
          };
          // Play on the way down and again on the way back up.
          ScrollTrigger.create({
            trigger: el,
            start: (self) => `top-=${rest(self)} 88%`,
            end: (self) => `bottom-=${rest(self)} 22%`,
            onEnter: enter,
            onEnterBack: enter,
          });
          // Reset only once fully off screen, so nothing disappears in view.
          ScrollTrigger.create({
            trigger: el,
            start: (self) => `top-=${rest(self)} bottom`,
            end: (self) => `bottom-=${rest(self)} top`,
            onLeave: leave,
            onLeaveBack: leave,
          });
        }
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
