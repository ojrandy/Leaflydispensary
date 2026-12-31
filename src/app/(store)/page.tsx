import { ArrowRight, Clock, Mail, MapPin, PackageCheck, Phone, ShieldCheck, ShoppingBag, Truck, UserRound, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CategoryArt } from "@/components/art/category-art";
import { EffectIcon } from "@/components/art/effect-icon";
import { ArticleCards } from "@/components/content/article-card";
import { Leaf } from "@/components/art/leaf";
import { StrainArt, strainInfo, type StrainKey } from "@/components/art/strain-art";
import { Carousel } from "@/components/store/carousel";
import { Faq, Guide, HolidayBanner, Services, Story } from "@/components/store/home-content";
import { HeroSlider } from "@/components/store/hero-slider";
import { ScrollReveal } from "@/components/store/scroll-reveal";
import { ProductCard, type CardProduct } from "@/components/store/product-grid";
import { Marquee } from "@/components/store/marquee";
import { PhonePreview } from "@/components/store/showcase";
import { Waitlist } from "@/components/store/waitlist";
import { store } from "@/config/store";
import { articles } from "@/content/blog";
import { holidayActive } from "@/lib/discounts";
import { shopHref } from "@/lib/catalog";
import {
  getBrandCount,
  getDeals,
  getFeaturedProducts,
  getFilterOptions,
  getNewProducts,
  getShowcase,
  getTopBrands,
} from "@/server/catalog";

const perks = [
  { title: "Delivery or pickup", text: "Choose at checkout", Icon: Truck },
  { title: "Pay online", text: "Choose your payment option", Icon: Wallet },
  { title: "No account needed", text: "Order as a guest", Icon: UserRound },
  { title: `Adults ${store.minimumAge}+`, text: "Legal age only", Icon: ShieldCheck },
];

const steps = [
  { title: "Fill your cart", text: "Browse the menu and add what you like. No account needed.", Icon: ShoppingBag },
  { title: "Send your order", text: "Choose delivery or pickup. We contact you to confirm it.", Icon: PackageCheck },
  { title: "Pay online", text: "Pick a payment option and upload your proof.", Icon: Wallet },
];

function Section({ id, eyebrow, title, href, children }: {
  id: string;
  eyebrow?: string;
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id}>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div data-reveal="left">
          {eyebrow && <p className="text-xs font-semibold tracking-widest text-leaf uppercase">{eyebrow}</p>}
          <h2 id={id} className="font-heading text-2xl sm:text-3xl">{title}</h2>
        </div>
        {href && (
          <Link data-reveal="right" href={href} className="inline-flex shrink-0 items-center gap-1 rounded-full border bg-card px-4 py-2 text-sm font-semibold hover:border-primary">
            See all <span className="sr-only">{title}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Rail({ label, products, from }: { label: string; products: CardProduct[]; from: "left" | "right" }) {
  return (
    <div data-reveal={from}>
      <Carousel label={label}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Carousel>
    </div>
  );
}

function Slide({ eyebrow, title, text, cta, href, photo, heading: Heading = "h2", first, right, position = "center" }: {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  photo: string;
  heading?: "h1" | "h2";
  first?: boolean;
  /** Puts the words on the right when the subject of the photo is on the left. */
  right?: boolean;
  position?: string;
}) {
  return (
    <div className="relative flex min-h-[520px] items-center overflow-hidden text-white md:min-h-[600px]">
      <Image src={photo} alt="" fill sizes="100vw" preload={first} className="object-cover" style={{ objectPosition: position }} />
      {/* Phones: shade from the bottom. Wider screens: shade only behind the words. */}
      <div className={`absolute inset-0 bg-night/70 md:bg-transparent md:from-night/95 md:via-night/55 md:to-transparent ${right ? "md:bg-linear-to-l" : "md:bg-linear-to-r"}`} />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 py-10">
        <div className={`rise max-w-xl ${right ? "md:ml-auto" : ""}`}>
          <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">{eyebrow}</p>
          <Heading className="mt-4 font-heading text-5xl leading-[1.02] text-balance sm:text-6xl lg:text-7xl">{title}</Heading>
          <p className="mt-5 max-w-md text-lg text-white/85">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={href} className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-accent-foreground transition-[filter] hover:brightness-110">
              {cta}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="#how" className="inline-flex h-12 items-center rounded-full border border-white/40 px-7 font-semibold hover:bg-white/10">
              How it works
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  const [showcase, featured, arrivals, deals, brands, { effects }, brandCount] = await Promise.all([
    getShowcase(),
    getFeaturedProducts(),
    getNewProducts(),
    getDeals(),
    getTopBrands(),
    getFilterOptions(),
    getBrandCount(),
  ]);
  return (
    <>
      <HeroSlider>
        <Slide
          first
          heading="h1"
          eyebrow={`Welcome to ${store.name}`}
          title="Good green, without the line"
          text="Order online for delivery or pickup and pay online."
          cta="Shop the menu"
          href="/shop"
          photo="/photos/hemp-crown.jpg"
        />
        <Slide
          eyebrow="Flower"
          title="Fresh flower, clearly labelled"
          text="Indica, sativa and hybrid, with size and potency shown where the product lists them."
          cta="Shop flower"
          href={shopHref({ category: "flower" })}
          photo="/photos/hero/flower.jpg"
        />
        <Slide
          right
          eyebrow="Pre-rolls"
          title="Rolled and ready"
          text="Singles and packs, ready when you are. Nothing to grind or roll."
          cta="Shop pre-rolls"
          href={shopHref({ category: "pre-rolls" })}
          photo="/photos/hero/pre-rolls.jpg"
          position="center 70%"
        />
        <Slide
          eyebrow="Vapes"
          title="Small, simple, discreet"
          text="Cartridges and vape pens. Compare strain type and potency before you choose."
          cta="Shop vapes"
          href={shopHref({ category: "vapes" })}
          photo="/photos/hero/vapes.jpg"
        />
        <Slide
          eyebrow="Edibles"
          title="Gummies and more"
          text="Start low and go slow. Edibles can take up to two hours to take effect."
          cta="Shop edibles"
          href={shopHref({ category: "edibles" })}
          photo="/photos/hero/edibles.jpg"
        />
      </HeroSlider>

      <ScrollReveal className="bands">
        <div className="space-y-8">
          <ul data-reveal-group="left down down right" className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-black/10 shadow-card md:grid-cols-4">
            {perks.map(({ title, text, Icon }) => (
              <li key={title} className="flex flex-col gap-2 bg-card p-4 sm:flex-row sm:items-center sm:gap-3">
                <Icon className="size-7 shrink-0 text-leaf" aria-hidden />
                <p>
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="block text-xs text-muted-foreground">{text}</span>
                </p>
              </li>
            ))}
          </ul>

          <nav aria-label="Shop by category">
            <ul data-reveal-group="up down" className="grid grid-cols-4 justify-items-center gap-x-3 gap-y-4 py-2 sm:gap-5 lg:grid-cols-8">
              {[...showcase, { id: "all", slug: "", name: "All products" }].map((category) => (
                <li key={category.id} className="w-full max-w-32">
                  <Link href={shopHref({ category: category.slug })} className="group flex w-full flex-col items-center gap-2 text-center">
                    <span className="grid size-16 place-items-center rounded-3xl bg-cream transition-all duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:rounded-full group-hover:bg-accent/30 sm:size-28">
                      <CategoryArt slug={category.slug} className="size-11 sm:size-20" />
                    </span>
                    <span className="text-xs font-semibold sm:text-sm">{category.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {holidayActive() && (
          <div>
            <div data-reveal="zoom">
              <HolidayBanner />
            </div>
          </div>
        )}

        {deals.length > 0 && (
          <div>
            <Section id="deals" eyebrow="Save today" title="Deals" href={shopHref({ deals: true })}>
              <Rail label="deals" products={deals} from="right" />
            </Section>
          </div>
        )}

        {featured.length > 0 && (
          <div>
            <Section id="featured" eyebrow="Picked for you" title="Featured" href="/shop">
              <Rail label="featured products" products={featured} from="left" />
            </Section>
          </div>
        )}

        <div>
          <Story />
        </div>

        <div>
          <PhonePreview
            products={showcase.flatMap((c) => c.products.filter((p) => p.images.length > 0).slice(0, 1)).slice(0, 4)}
            productCount={showcase.reduce((sum, c) => sum + c._count.products, 0)}
            brandCount={brandCount}
          />
        </div>

        <div>
          <Services />
        </div>

        <div>
          <Section id="strains" eyebrow="Find your type" title="Shop by strain type">
            <ul data-reveal-group="left down right" className="grid gap-4 md:grid-cols-3">
              {(Object.keys(strainInfo) as StrainKey[]).map((key) => (
                <li key={key}>
                  <Link
                    href={shopHref({ strain: key })}
                    className="on-dark group relative flex min-h-44 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white transition-transform duration-300 ease-out-soft hover:-translate-y-1"
                    style={{ backgroundImage: `linear-gradient(135deg, ${strainInfo[key].from}, ${strainInfo[key].to})` }}
                  >
                    <StrainArt strain={key} className="absolute inset-0 transition-transform duration-600 group-hover:scale-105" />
                    <span className="relative font-heading text-3xl">{strainInfo[key].name}</span>
                    <span className="relative text-sm text-white/85">{strainInfo[key].note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        {showcase.map(
          (category) =>
            category.products.length > 0 && (
              <div key={category.id}>
                <Section
                  id={`rail-${category.slug}`}
                  eyebrow={`${category._count.products} on the menu`}
                  title={category.name}
                  href={shopHref({ category: category.slug })}
                >
                  <Rail label={category.name.toLowerCase()} products={category.products} from="right" />
                </Section>
              </div>
            ),
        ).slice(0, 3)}

        {effects.length > 0 && (
          <div>
            <Section id="effects" eyebrow="Browse by effect" title="How would you like to feel?">
              <ul data-reveal-group="up down" className="flex flex-wrap gap-3">
                {effects.map((effect) => (
                  <li key={effect}>
                    <Link href={shopHref({ effect })} className="flex items-center gap-2 rounded-full bg-card py-3 pr-5 pl-4 font-semibold capitalize shadow-card ring-1 ring-black/5 hover:ring-primary">
                      <EffectIcon effect={effect} className="size-5 text-leaf" />
                      {effect}
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        )}

        {brands.length > 0 && (
          <div>
            <Section id="brands" eyebrow="On our shelves" title="Shop by brand">
              <ul data-reveal-group="left down up right" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {brands.map((brand, i) => (
                  <li key={brand.name} className={i >= 6 ? "hidden sm:block" : undefined}>
                    <Link href={shopHref({ brand: brand.name })} className="flex h-full flex-col items-center gap-2 rounded-2xl text-center sm:flex-row sm:gap-3 sm:text-left bg-card p-3 shadow-card ring-1 ring-black/5 hover:ring-primary">
                      <span aria-hidden className={`grid size-12 shrink-0 place-items-center rounded-full font-heading text-xl text-white ${["bg-primary", "bg-leaf", "bg-sativa", "bg-indica"][i % 4]}`}>
                        {brand.name.replace(/^the /i, "")[0]?.toUpperCase()}
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 text-sm font-semibold sm:line-clamp-1 sm:text-base">{brand.name}</span>
                        <span className="block text-sm text-muted-foreground">{brand.count} products</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        )}

        {arrivals.length > 0 && (
          <div>
            <Section id="arrivals" eyebrow="Just in" title="New arrivals" href="/shop">
              <Rail label="new arrivals" products={arrivals} from="left" />
            </Section>
          </div>
        )}

        <div>
          <Section id="blog" eyebrow="Learn" title="From the blog" href="/blog">
            <div data-reveal="down">
              <ArticleCards articles={["cannabis-flower-basics", "edibles-start-low-go-slow", "ordering-online-step-by-step"].flatMap((slug) => articles.find((a) => a.slug === slug) ?? [])} />
            </div>
          </Section>
        </div>

        <div>
          <Waitlist />
        </div>

        <div>
          <Guide />
        </div>

        <div>
          <div data-reveal="right">
            <Marquee />
          </div>
        </div>

        <div id="how" className="scroll-mt-40">
        <section aria-labelledby="ordering" className="on-dark relative overflow-hidden rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10">
          <Leaf className="absolute -right-16 -bottom-20 h-80 rotate-[-24deg] text-white/[0.07]" />
          <h2 data-reveal="up" id="ordering" className="font-heading text-3xl">Ordering takes three steps</h2>
          <ol data-reveal-group="left down right" className="relative mt-8 grid gap-8 md:grid-cols-3">
            {steps.map(({ title, text, Icon }, index) => (
              <li key={title} className="flex gap-4 md:flex-col">
                <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <Icon className="size-8" aria-hidden />
                  <span aria-hidden className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-white text-sm font-bold text-primary">
                    {index + 1}
                  </span>
                </span>
                <div>
                  <h3 className="font-heading text-xl">{title}</h3>
                  <p className="mt-1 text-sm text-white/80">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        </div>

        <div>
          <Faq />
        </div>

        <div>
          <Section id="visit" eyebrow="Say hello" title="Hours and contact">
            <dl data-reveal-group="left down up right" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Hours", value: store.hours, Icon: Clock },
                { label: "Address", value: store.address, Icon: MapPin },
                { label: "Phone", value: store.phone, Icon: Phone },
                { label: "Email", value: store.email, Icon: Mail },
              ].map(({ label, value, Icon }) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-card ring-1 ring-black/5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cream text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="font-semibold break-words">{value || "To be confirmed"}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </ScrollReveal>
    </>
  );
}
