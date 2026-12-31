"use client";

import { useState, useTransition } from "react";
import { inputClass } from "@/components/admin/styles";
import { Button } from "@/components/ui/button";
import { importLegacyReviews, type ReviewImportState } from "@/server/review-import";

export function ReviewImportForm() {
  const [file, setFile] = useState<File>();
  const [state, setState] = useState<ReviewImportState>();
  const [pending, startTransition] = useTransition();

  function send(confirm: boolean) {
    if (!file) return;
    const data = new FormData();
    data.set("file", file);
    if (confirm) data.set("confirm", "1");
    startTransition(async () => {
      try {
        setState(await importLegacyReviews(data));
      } catch {
        setState({ message: "Upload failed. Check the connection and file size, then try again." });
      }
    });
  }

  const summary = state?.summary;
  return (
    <div className="space-y-3">
      <label className="block">
        Old site reviews CSV (up to 12 MB)
        <input
          type="file"
          accept=".csv,text/csv"
          disabled={pending}
          onChange={(event) => {
            setFile(event.target.files?.[0]);
            setState(undefined);
          }}
          className={inputClass}
        />
      </label>
      <div role="status" className="space-y-2 text-sm">
        {state && <p className="font-medium">{state.message}</p>}
        {summary && (
          <p>
            Matched to active products: {summary.matched} | Unmatched SKUs: {summary.unmatched} | Invalid rows: {summary.invalid}
          </p>
        )}
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="outline" disabled={!file || pending} onClick={() => send(false)} className="h-11 px-5">
          {pending ? "Working…" : "Preview"}
        </Button>
        {summary && !summary.saved && summary.matched > 0 && (
          <Button type="button" disabled={pending} onClick={() => send(true)} className="h-11 px-5">
            Confirm import
          </Button>
        )}
      </div>
    </div>
  );
}
