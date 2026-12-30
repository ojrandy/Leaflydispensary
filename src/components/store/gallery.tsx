"use client";

import { useState } from "react";
import { ProductPhoto } from "@/components/store/product-photo";

export function Gallery({ images }: { images: { id: string; path: string; alt: string }[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="space-y-3">
      <ProductPhoto image={images[index]} />
      {images.length > 1 && (
        <ul className="grid grid-cols-5 gap-2">
          {images.map((image, i) => (
            <li key={image.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show picture ${i + 1} of ${images.length}`}
                aria-current={i === index}
                className="block w-full rounded-lg border-2 border-transparent aria-current:border-primary"
              >
                <ProductPhoto image={{ ...image, alt: "" }} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
