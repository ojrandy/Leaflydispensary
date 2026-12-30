import { Package } from "lucide-react";

export function ProductPhoto({ image }: { image?: { path: string; alt: string } }) {
  return (
    <div className="grid aspect-square place-items-center overflow-hidden rounded-lg bg-muted">
      {image ? (
        // Uploaded files are added at runtime, so they bypass the image optimiser.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/uploads/${image.path}`} alt={image.alt} loading="lazy" decoding="async" className="size-full object-cover object-[50%_65%]" />
      ) : (
        <Package className="size-10 text-muted-foreground" aria-hidden />
      )}
    </div>
  );
}
