"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A header link with a gold underline that slides in, and stays on the current page. */
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const current = usePathname() === href;

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="relative flex items-center gap-2 py-3 text-sm font-semibold text-white/80 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100 aria-[current=page]:text-white aria-[current=page]:after:scale-x-100"
    >
      {children}
    </Link>
  );
}
