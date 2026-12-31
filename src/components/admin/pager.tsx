import Link from "next/link";

export function Pager({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) {
  if (pages <= 1) return null;
  const link = "rounded-lg border bg-card px-3 py-1.5 hover:bg-muted";
  return (
    <nav aria-label="Pages" className="flex items-center justify-between gap-3 text-sm">
      <span className="text-muted-foreground">Page {page} of {pages}</span>
      <span className="flex gap-2">
        {page > 1 && <Link href={href(page - 1)} className={link}>Previous</Link>}
        {page < pages && <Link href={href(page + 1)} className={link}>Next</Link>}
      </span>
    </nav>
  );
}
