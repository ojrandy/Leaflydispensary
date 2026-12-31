// Picture compositions for the home page: cut-out photos and a phone preview of the menu.
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductPhoto } from "@/components/store/product-photo";

const hexagon = "50,2 93,26 93,74 50,98 7,74 7,26";

export function PhotoShapes() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute top-0 left-[4%] aspect-square w-[52%] overflow-hidden rounded-full">
        <Image src="/photos/hemp-crown.jpg" alt="The top of a cannabis plant" fill sizes="(min-width: 768px) 320px, 70vw" className="object-cover" />
      </div>
      <div className="absolute top-[30%] right-0 aspect-[10/9] w-[55%] overflow-hidden [clip-path:polygon(0_0,100%_0,50%_100%)]">
        <Image src="/photos/bud-white.jpg" alt="A dried cannabis flower" fill sizes="(min-width: 768px) 420px, 100vw" className="scale-150 object-cover" />
      </div>
      <div className="absolute bottom-0 left-0 h-[38%] w-[64%] overflow-hidden rounded-[999px]">
        <Image src="/photos/jars.jpg" alt="Glass jars filled with dried flower" fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover object-bottom" />
      </div>
      <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute top-[14%] left-[27%] w-[56%] text-accent/50">
        <polygon points={hexagon} fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
}

type PreviewProduct = { id: string; name: string; images: { path: string; alt: string }[] };

const bubble = "absolute rounded-full bg-card px-5 py-3 text-sm shadow-raised sm:text-lg";

export function PhonePreview({ products, productCount, brandCount }: {
  products: PreviewProduct[];
  productCount: number;
  brandCount: number;
}) {
  return (
    <section aria-labelledby="preview" className="grid items-center gap-10 md:grid-cols-2">
      <div data-reveal="left" aria-hidden className="relative mx-auto w-full max-w-md py-6">
        <svg viewBox="0 0 100 100" className="absolute top-0 right-0 w-2/5 text-sativa/40">
          <polygon points={hexagon} fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <div className="absolute bottom-[4%] left-[6%] aspect-square w-3/5 rotate-45 border-4 border-accent/70" />
        <svg viewBox="0 0 100 90" className="absolute right-[2%] bottom-[10%] w-1/4 text-indica/40">
          <polygon points="4,4 96,4 50,86" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
        <div className="relative mx-auto w-3/5 rounded-[2.5rem] border-8 border-night bg-card p-3 pt-8 shadow-raised">
          <span className="absolute top-2 left-1/2 h-4 w-20 -translate-x-1/2 rounded-full bg-night" />
          <p className="mb-3 text-center text-sm font-semibold">The menu</p>
          <ul className="grid grid-cols-2 gap-2">
            {products.map((product) => (
              <li key={product.id} className="rounded-xl p-1 ring-1 ring-black/10">
                <ProductPhoto image={product.images[0]} />
                <p className="mt-1 truncate text-center text-xs font-semibold">{product.name}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className={`${bubble} top-[16%] right-0`}><b>{productCount}</b> products.</p>
        {brandCount > 0 && <p className={`${bubble} top-[44%] left-0`}><b>{brandCount}</b> brands.</p>}
        <p className={`${bubble} right-[4%] bottom-[8%]`}><b>No</b> account needed.</p>
      </div>
      <div data-reveal="right">
        <p className="text-xs font-semibold tracking-widest text-leaf uppercase">On your phone</p>
        <h2 id="preview" className="mt-2 font-heading text-3xl text-balance sm:text-5xl">The whole menu in your pocket</h2>
        <p className="mt-4 text-muted-foreground">
          {productCount} products{brandCount > 0 && ` from ${brandCount} brands`}. Order as a guest and pay when you receive it.
        </p>
        <Link href="/shop" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:bg-primary/85">
          Browse the menu
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
