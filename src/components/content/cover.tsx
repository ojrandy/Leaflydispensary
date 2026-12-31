/* eslint-disable @next/next/no-img-element -- uploads are added at runtime, so skip the optimiser */
import type { Picture } from "@/server/article-media";

/** A photo that shows what a guide is about. */
export function Cover({ picture, className, eager }: { picture: Picture; className?: string; eager?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-cream ${className ?? ""}`}>
      <img
        src={picture.src}
        alt={picture.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}
