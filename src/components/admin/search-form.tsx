import { Search } from "lucide-react";

/** A plain GET form, so the search term lives in the address. */
export function SearchForm({ action, q, label, hidden }: { action: string; q: string; label: string; hidden?: Record<string, string> }) {
  return (
    <form action={action} role="search" className="relative w-full sm:w-80">
      {Object.entries(hidden ?? {}).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <Search aria-hidden className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        name="q"
        defaultValue={q}
        key={q}
        aria-label={label}
        placeholder={label}
        maxLength={80}
        className="h-10 w-full rounded-lg border border-input bg-card pr-3 pl-9 text-sm focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15"
      />
    </form>
  );
}
