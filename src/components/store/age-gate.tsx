import { Button } from "@/components/ui/button";
import { store } from "@/config/store";
import { confirmAge } from "@/server/age";

export function AgeGate() {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-title"
      className="fixed inset-0 z-50 grid place-items-center bg-primary p-4"
    >
      <div className="w-full max-w-sm rounded-xl bg-card p-8 text-center">
        <h2 id="age-title" className="font-heading text-2xl text-primary">
          Are you {store.minimumAge} or older?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You must be of legal age to enter {store.name}.
        </p>
        <form action={confirmAge} className="mt-6">
          <Button type="submit" className="h-11 w-full">
            Yes, I am {store.minimumAge} or older
          </Button>
        </form>
        <a href="https://www.google.com" className="mt-4 inline-block text-sm underline">
          No, leave this site
        </a>
      </div>
    </div>
  );
}
