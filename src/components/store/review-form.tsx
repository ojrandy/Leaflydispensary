"use client";

import { startTransition, useActionState } from "react";
import { Button } from "@/components/ui/button";
import { MAX_COMMENT } from "@/lib/reviews";
import { submitReview } from "@/server/reviews";

const inputClass = "mt-1 w-full rounded-lg border bg-card px-3 py-2.5";

export function ReviewForm({ number = "", accessKey = "", productId, name, defaultName = "" }: {
  /** The order number and key, only when reviewing from an order. */
  number?: string;
  accessKey?: string;
  productId: string;
  name: string;
  defaultName?: string;
}) {
  const [result, action, pending] = useActionState(submitReview, null);
  if (result?.ok) return <p role="status" className="text-sm font-medium text-leaf">{name}: {result.message}</p>;

  return (
    // onSubmit keeps what was typed when the server answers with an error.
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-3 border-t pt-3 first-of-type:border-0 first-of-type:pt-0"
    >
      <input type="hidden" name="number" value={number} />
      <input type="hidden" name="key" value={accessKey} />
      <input type="hidden" name="productId" value={productId} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <fieldset>
        <legend className="font-medium">{name}</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="flex h-11 cursor-pointer items-center gap-1 rounded-full border bg-card px-3 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground">
              <input type="radio" name="rating" value={n} required className="sr-only" />
              {n} <span aria-hidden>★</span>
              <span className="sr-only">{n === 1 ? "star" : "stars"}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm">
        Name to show
        <input name="name" required maxLength={40} defaultValue={defaultName} className={inputClass} />
      </label>
      <label className="block text-sm">
        Your review (optional)
        <textarea name="comment" rows={3} maxLength={MAX_COMMENT} className={inputClass} />
      </label>
      {result && <p role="status" className="text-sm text-destructive">{result.message}</p>}
      <Button type="submit" disabled={pending} className="h-11 w-full">
        {pending ? "Sending…" : "Send review"}
      </Button>
    </form>
  );
}
