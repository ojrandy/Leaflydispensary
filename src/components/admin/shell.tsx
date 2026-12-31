"use client";

import {
  CornerDownLeft,
  ExternalLink,
  FileUp,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PanelLeftClose,
  Search,
  ShoppingBag,
  Star,
  Tags,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import mark from "../../app/icon.png";
import logo from "../../../public/logo-light.png";

type Item = { href: string; label: string; icon: LucideIcon; badge?: "orders" };

const groups: { title: string; items: Item[] }[] = [
  { title: "Overview", items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }] },
  {
    title: "Sales",
    items: [
      { href: "/admin/orders", label: "Orders", icon: ShoppingBag, badge: "orders" },
      { href: "/admin/payments", label: "Payments", icon: Landmark },
    ],
  },
  {
    title: "Catalogue",
    items: [
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: Tags },
      { href: "/admin/products/import", label: "Import / export", icon: FileUp },
    ],
  },
  {
    title: "Audience",
    items: [
      { href: "/admin/reviews", label: "Reviews", icon: Star },
      { href: "/admin/waitlist", label: "Waiting list", icon: Users },
    ],
  },
];
const items = groups.flatMap((g) => g.items);

/** The longest matching address wins, so Import does not also light up Products. */
function activeHref(path: string) {
  return items
    .filter((i) => path === i.href || (i.href !== "/admin" && path.startsWith(`${i.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}

export function AdminShell({
  storeName,
  email,
  newOrders,
  children,
}: {
  storeName: string;
  email: string;
  newOrders: number;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const active = activeHref(path);
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const palette = useRef<HTMLDialogElement>(null);
  const name = email.split("@")[0];

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        palette.current?.showModal();
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const narrow = collapsed ? "lg:hidden" : "";

  return (
    <div className="admin flex min-h-screen w-full">
      {open && <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-black/50 lg:hidden" />}

      <aside
        className={`on-dark fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-night text-white transition-[transform,width,visibility] duration-300 ease-out-soft lg:visible lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "" : "invisible -translate-x-full"
        } ${collapsed ? "lg:w-[76px]" : ""}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <Link href="/admin" aria-label={`${storeName} dashboard`} className="flex items-center justify-center">
            <Image src={logo} alt="" sizes="180px" preload className={`h-10 w-auto ${narrow}`} />
            <Image src={mark} alt="" sizes="40px" className={`hidden size-10 ${collapsed ? "lg:block" : ""}`} />
          </Link>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 lg:hidden">
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Dashboard" className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
          {groups.map((group) => (
            <div key={group.title}>
              <p className={`px-3 pb-1.5 text-[11px] font-semibold tracking-[0.12em] text-white/45 uppercase ${narrow}`}>{group.title}</p>
              <ul className="space-y-1">
                {group.items.map(({ href, label, icon: Icon, badge }) => {
                  const count = badge === "orders" ? newOrders : 0;
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        title={label}
                        onClick={() => setOpen(false)}
                        aria-current={active === href ? "page" : undefined}
                        className={`group relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white aria-[current=page]:bg-linear-to-r aria-[current=page]:from-[#0B8A4F] aria-[current=page]:to-[#0B6E47] aria-[current=page]:text-white aria-[current=page]:shadow-lg ${
                          collapsed ? "lg:justify-center" : ""
                        }`}
                      >
                        <Icon aria-hidden className="size-[18px] shrink-0 transition-transform group-hover:scale-110" />
                        <span className={`flex-1 ${collapsed ? "lg:sr-only" : ""}`}>{label}</span>
                        {count > 0 && (
                          <span
                            className={`rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-night ${
                              collapsed ? "lg:absolute lg:-top-1 lg:-right-1 lg:px-1.5" : ""
                            }`}
                          >
                            {count}
                            <span className="sr-only"> new</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          aria-pressed={collapsed}
          className="hidden h-12 items-center justify-center gap-2 border-t border-white/10 text-sm text-white/60 hover:text-white lg:flex"
        >
          <PanelLeftClose aria-hidden className={`size-4 transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
          <span className={collapsed ? "sr-only" : ""}>Collapse menu</span>
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-white/85 px-3 backdrop-blur sm:px-6">
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="p-2 lg:hidden">
            <Menu className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => palette.current?.showModal()}
            className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-lg border bg-muted/60 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted sm:max-w-72"
          >
            <Search aria-hidden className="size-4 shrink-0" />
            <span className="truncate">Search or jump to…</span>
            <kbd className="ml-auto hidden rounded border bg-card px-1.5 font-sans text-[11px] sm:inline">Ctrl K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <a href="/" target="_blank" rel="noreferrer" className="hidden h-10 items-center gap-2 rounded-lg border bg-card px-3 text-sm font-medium hover:bg-muted md:flex">
              <ExternalLink aria-hidden className="size-4" /> View store
            </a>
            <span aria-hidden className="grid size-9 place-items-center rounded-full bg-night text-sm font-bold text-white uppercase ring-2 ring-accent">
              {name[0]}
            </span>
            <span className="hidden leading-tight md:block">
              <span className="block max-w-40 truncate text-sm font-semibold">{name}</span>
              <span className="block text-xs text-muted-foreground">Administrator</span>
            </span>
            <button type="button" aria-label="Sign out" title="Sign out" onClick={() => signOut({ callbackUrl: "/admin/login" })} className="rounded-lg p-2 hover:bg-muted">
              <LogOut className="size-4" />
            </button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1400px] flex-1 p-3 sm:p-6">{children}</main>
      </div>

      <CommandPalette dialog={palette} />
    </div>
  );
}

function CommandPalette({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const term = query.trim();
  const results = [
    ...items.filter((i) => i.label.toLowerCase().includes(term.toLowerCase())).map((i) => ({ label: i.label, href: i.href, icon: i.icon })),
    ...(term
      ? [
          { label: `Search orders for “${term}”`, href: `/admin/orders?q=${encodeURIComponent(term)}`, icon: ShoppingBag },
          { label: `Search products for “${term}”`, href: `/admin/products?q=${encodeURIComponent(term)}`, icon: Package },
        ]
      : []),
  ];

  function go(href: string) {
    dialog.current?.close();
    router.push(href);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((index + (event.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    }
    if (event.key === "Enter" && results[index]) go(results[index].href);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Search or jump to"
      onClose={() => {
        setQuery("");
        setIndex(0);
      }}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      className="mx-auto mt-[12vh] w-[min(92vw,34rem)] rounded-2xl border bg-card p-0 text-foreground shadow-raised backdrop:bg-night/60 backdrop:backdrop-blur-sm open:animate-in open:fade-in open:zoom-in-95"
    >
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIndex(0);
        }}
        onKeyDown={onKeyDown}
        autoFocus
        maxLength={80}
        aria-label="Search pages, orders and products"
        placeholder="Type a page, order number, customer or product"
        className="h-14 w-full border-b bg-transparent px-4 outline-none"
      />
      <ul className="max-h-80 overflow-y-auto p-2">
        {results.map(({ label, href, icon: Icon }, i) => (
          <li key={href}>
            <button
              type="button"
              onClick={() => go(href)}
              onMouseEnter={() => setIndex(i)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${i === index ? "bg-primary text-primary-foreground" : ""}`}
            >
              <Icon aria-hidden className="size-4 shrink-0" />
              <span className="flex-1 truncate">{label}</span>
              {i === index && <CornerDownLeft aria-hidden className="size-3.5" />}
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
