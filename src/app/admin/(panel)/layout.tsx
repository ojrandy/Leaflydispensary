import Link from "next/link";
import { SignOut } from "@/components/admin/sign-out";
import { store } from "@/config/store";
import { requireAdmin } from "@/server/session";

const links = [
  ["/admin", "Overview"],
  ["/admin/orders", "Orders"],
  ["/admin/products", "Products"],
  ["/admin/categories", "Categories"],
  ["/admin/waitlist", "Waiting list"],
  ["/", "View store"],
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <>
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
          <p className="font-heading text-xl">{store.name}</p>
          <nav aria-label="Dashboard" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="hover:text-accent">{label}</Link>
            ))}
            <SignOut />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6">{children}</main>
    </>
  );
}
