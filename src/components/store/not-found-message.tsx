import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NotFoundMessage() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h1 className="font-heading text-3xl">Page not found</h1>
      <p className="mt-2 text-muted-foreground">It may have moved, or the product is no longer sold.</p>
      <Link href="/shop" className={cn(buttonVariants(), "mt-6 h-11 px-8")}>Browse the menu</Link>
    </div>
  );
}
