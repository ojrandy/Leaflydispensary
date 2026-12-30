"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./catalog.module.css";

/** Shows the product photo, or a labelled placeholder if it is missing or not an image. */
export function ProductImage({ src, name, category }: { src: string | null; name: string; category: string }) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);

  // Catches an image that failed before React attached onError.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0 && img.currentSrc) setFailed(true);
  }, []);

  if (failed || !src) return <div className={styles.placeholder} role="img" aria-label={`No photo of ${name}`}>{category}</div>;
  // A plain <img> is deliberate: these files sit on a government server and may not be images.
  // Switch to next/image once you host your own copies.
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} className={styles.image} src={src} alt={name} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
}
