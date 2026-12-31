// Original line icons, one per category, drawn for this shop.
const icons: Record<string, React.ReactNode> = {
  flower: (
    <path d="M32 6c5 7 7 17 4 27 4-7 10-12 17-13-1 9-7 15-13 18 6-1 13 0 17 4-5 5-13 6-20 3 3 3 5 7 5 11-4 0-8-3-9-7v10h-2V49c-1 4-5 7-9 7 0-4 2-8 5-11-7 3-15 2-20-3 4-4 11-5 17-4-6-3-12-9-13-18 7 1 13 6 17 13-3-10-1-20 4-27Z" />
  ),
  "pre-rolls": (
    <>
      <path d="m16 44 36-22 6 9-37 20c-3 1-7-4-5-7ZM45 26l6 9M51 23l4 7" />
      <path d="M12 38c-5-5 4-9-1-15s1-9 3-11" />
    </>
  ),
  cartridges: (
    <>
      <path d="m23 33 22-22a5 5 0 0 1 7 7L30 40M23 33l7 7-6 6-7-7ZM17 39l7 7-8 8a5 5 0 0 1-7-7ZM30 30l9-9" />
    </>
  ),
  vapes: (
    <>
      <path d="m10 47 27-33 13 11-27 33ZM30 22l13 11M41 9l3-4 13 11-3 4M37 14l4-5 13 11-4 5" />
    </>
  ),
  edibles: (
    <>
      <circle cx="32" cy="32" r="14" />
      <path d="M20 25c8 5 16 5 24 0M19 36c8-5 18-5 26 0M19 40 9 39l5 6-3 9 8-4 6 6-1-12M45 24l10 1-5-6 3-9-8 4-6-6 1 12" />
    </>
  ),
  concentrates: (
    <>
      <path d="m39 9 10-5 11 11-5 10M36 12l16 16M41 17 19 39l-2 8-7 7 1 1 7-7 8-2 22-22M27 37l12-12" />
      <path d="M46 40s7 9 7 13a7 7 0 0 1-14 0c0-4 7-13 7-13Z" />
    </>
  ),
  all: (
    <path d="M12 12h16v16H12zM36 12h16v16H36zM12 36h16v16H12zM36 36h16v16H36z" />
  ),
  topicals: (
    <>
      <path d="M16 26h32v5H16zM18 31h28v19a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6ZM24 26v-8h16v8" />
      <path d="M32 36c6 4 6 11 0 15-6-4-6-11 0-15Zm0 4v11" />
    </>
  ),
};

/** An empty slug means "all products"; an unknown category gets the leaf. */
export function CategoryArt({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`text-primary ${className ?? ""}`}
    >
      {icons[slug || "all"] ?? icons.flower}
    </svg>
  );
}
