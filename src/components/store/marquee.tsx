"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const photos = [
  { src: "/photos/bud.jpg", alt: "Close-up of a dried cannabis flower" },
  { src: "/photos/dew.jpg", alt: "Water drops on a cannabis leaf" },
  { src: "/photos/garden.jpg", alt: "Flowering cannabis plants" },
  { src: "/photos/seedling.jpg", alt: "A young plant seen from above" },
  { src: "/photos/sunlit-leaf.jpg", alt: "A leaf lit by the sun against the sky" },
  { src: "/photos/greenhouse.jpg", alt: "Sunlight inside a greenhouse" },
];

/** A strip of photos that slides sideways without end. */
export function Marquee() {
  const [playing, setPlaying] = useState(true);

  return (
    <section aria-label="Photo gallery" className="relative mx-[calc(50%-50vw)] overflow-hidden motion-reduce:overflow-x-auto">
      <div
        className="flex w-max animate-[marquee_90s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={playing ? undefined : { animationPlayState: "paused" }}
      >
        {/* The list is drawn twice so the loop has no seam. */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
            {photos.map((photo) => (
              <li key={photo.src} className="relative h-48 w-72 overflow-hidden rounded-2xl sm:h-64 sm:w-96">
                <Image src={photo.src} alt={photo.alt} fill sizes="384px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? "Pause gallery" : "Play gallery"}
        className="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70 motion-reduce:hidden"
      >
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
      </button>
    </section>
  );
}
