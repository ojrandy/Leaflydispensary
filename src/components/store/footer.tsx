import Link from "next/link";
import { store } from "@/config/store";

export function Footer() {
  const contacts = [store.address, store.phone, store.email, store.hours].filter(Boolean);

  return (
    <footer className="mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1200px] px-4 py-8 text-sm">
        <p className="font-heading text-xl">{store.name}</p>
        {contacts.map((line) => (
          <p key={line} className="mt-1">{line}</p>
        ))}
        <nav aria-label="Footer" className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
          {["about", "contact", "privacy", "terms"].map((page) => (
            <Link key={page} href={`/${page}`} className="capitalize underline">{page}</Link>
          ))}
        </nav>
        <p className="mt-4 opacity-80">
          For adults aged {store.minimumAge} and over only.
        </p>
      </div>
    </footer>
  );
}
