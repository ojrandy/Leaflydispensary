import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  activeFilterCount,
  shopHref,
  sortOptions,
  strainSlugs,
  thcSteps,
  type ShopParams,
} from "@/lib/catalog";

const field = "mt-1 h-11 w-full rounded-lg border bg-card px-2";

/** A plain GET form, so the filters work without JavaScript and live in the address. */
export function FilterForm({
  params,
  brands,
  effects,
}: {
  params: ShopParams;
  brands: string[];
  effects: string[];
}) {
  const selects = [
    {
      name: "strain",
      label: "Strain type",
      value: params.strain,
      options: strainSlugs.map((slug) => [slug, slug[0].toUpperCase() + slug.slice(1)]),
    },
    { name: "brand", label: "Brand", value: params.brand, options: brands.map((v) => [v, v]) },
    { name: "effect", label: "Effect", value: params.effect, options: effects.map((v) => [v, v]) },
    {
      name: "thc",
      label: "Minimum THC",
      value: String(params.thc || ""),
      options: thcSteps.map((v) => [String(v), `${v}% or more`]),
    },
  ];

  return (
    <form
      // Without a key the fields keep their old values after a link changes the address.
      key={shopHref(params)}
      action={shopHref({ category: params.category })}
      className="space-y-4 text-sm"
    >
      {params.q && <input type="hidden" name="q" value={params.q} />}

      <label className="block font-medium">
        Sort by
        <select name="sort" defaultValue={params.sort} className={field}>
          {Object.entries(sortOptions).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>

      {selects.map((select) => (
        <label key={select.name} className="block font-medium">
          {select.label}
          <select name={select.name} defaultValue={select.value} className={field}>
            <option value="">Any</option>
            {select.options.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
      ))}

      <fieldset>
        <legend className="font-medium">Price</legend>
        <div className="flex gap-2">
          {(["min", "max"] as const).map((name) => (
            <input
              key={name}
              type="number"
              name={name}
              min={0}
              inputMode="numeric"
              defaultValue={params[name] ?? ""}
              placeholder={name === "min" ? "From" : "To"}
              aria-label={name === "min" ? "Lowest price" : "Highest price"}
              className={field}
            />
          ))}
        </div>
      </fieldset>

      <label className="flex items-center gap-2 font-medium">
        <input type="checkbox" name="deals" value="1" defaultChecked={params.deals} className="size-5 accent-primary" />
        On sale only
      </label>

      <Button type="submit" className="h-11 w-full">Show results</Button>
      {activeFilterCount(params) > 0 && (
        <Link href={shopHref({ category: params.category, q: params.q })} className="block text-center underline">
          Clear filters
        </Link>
      )}
    </form>
  );
}
