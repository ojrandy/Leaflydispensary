"use client";

import { useState, useTransition } from "react";
import { inputClass } from "@/components/admin/styles";
import { Button } from "@/components/ui/button";
import { importProducts, uploadProductImage, type ImportState } from "@/server/admin";

export function ImportForm() {
  const [file, setFile] = useState<File>();
  const [state, setState] = useState<ImportState>();
  const [pending, startTransition] = useTransition();

  function send(confirm: boolean) {
    if (!file) return;
    const data = new FormData();
    data.set("file", file);
    if (confirm) data.set("confirm", "1");
    startTransition(async () => {
      try {
        setState(await importProducts(data));
      } catch {
        setState({ message: "Upload failed. Check your connection and the file size." });
      }
    });
  }

  const summary = state?.summary;

  return (
    <div className="space-y-3">
      <label className="block">
        CSV file
        <input
          type="file"
          accept=".csv,text/csv"
          disabled={pending}
          onChange={(e) => {
            setFile(e.target.files?.[0]);
            setState(undefined);
          }}
          className={inputClass}
        />
      </label>

      <div role="status" className="space-y-2 text-sm">
        {state && <p className="font-medium">{state.message}</p>}
        {summary && (
          <>
            <p>
              {summary.saved ? "Created" : "To create"}: {summary.create} ·{" "}
              {summary.saved ? "Updated" : "To update"}: {summary.update} · Rejected:{" "}
              {summary.rejected.length}
            </p>
            {summary.rejected.length > 0 && (
              <ul className="max-h-60 overflow-y-auto text-destructive">
                {summary.rejected.map((r) => (
                  <li key={r.line}>
                    Line {r.line}{r.sku && ` (${r.sku})`}: {r.reason}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <div className="flex gap-2">
        <Button type="button" variant="outline" disabled={!file || pending} onClick={() => send(false)} className="h-11 px-5">
          Preview
        </Button>
        {summary && !summary.saved && summary.create + summary.update > 0 && (
          <Button type="button" disabled={pending} onClick={() => send(true)} className="h-11 px-5">
            Confirm import
          </Button>
        )}
      </div>
    </div>
  );
}

export function ImageUpload() {
  const [results, setResults] = useState<string[]>([]);
  const [pending, startTransition] = useTransition();

  function upload(files: File[]) {
    setResults([]);
    startTransition(async () => {
      for (const file of files) {
        const data = new FormData();
        data.set("image", file);
        const message = await uploadProductImage(data).catch(() => "Upload failed. Use 4 MB or smaller.");
        setResults((done) => [...done, `${file.name}: ${message}`]);
      }
    });
  }

  return (
    <div className="space-y-2">
      <label className="block">
        Pictures (JPG, PNG or WebP, up to 4 MB each)
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          disabled={pending}
          onChange={(e) => upload(Array.from(e.target.files ?? []))}
          className={inputClass}
        />
      </label>
      <ul role="status" className="max-h-60 overflow-y-auto text-sm">
        {results.map((result, i) => (
          <li key={i}>{result}</li>
        ))}
      </ul>
    </div>
  );
}
