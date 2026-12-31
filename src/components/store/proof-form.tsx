"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { submitProof } from "@/server/proof";

const inputClass = "mt-1 w-full rounded-lg border bg-card px-3 py-2.5";

export function ProofForm({ number, accessKey, sent }: { number: string; accessKey: string; sent: boolean }) {
  const [result, setResult] = useState<{ ok: boolean; message: string }>();
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const file = data.get("proof");
    if (file instanceof File && file.size > 4 * 1024 * 1024) {
      setResult({ ok: false, message: "Image must be 4 MB or smaller." });
      return;
    }
    startTransition(async () => {
      try {
        setResult(await submitProof(data));
      } catch {
        setResult({ ok: false, message: "Upload failed. Please try again." });
      }
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input type="hidden" name="number" value={number} />
      <input type="hidden" name="key" value={accessKey} />
      <label className="block">
        Payment reference or transaction ID
        <input name="reference" required minLength={3} maxLength={100} className={inputClass} />
      </label>
      <label className="block">
        Screenshot of the payment (JPG, PNG or WebP, up to 4 MB)
        <input name="proof" type="file" required accept="image/jpeg,image/png,image/webp" className={inputClass} />
      </label>
      {result && (
        <p role="status" className={result.ok ? "text-sm font-medium text-leaf" : "text-sm text-destructive"}>
          {result.message}
        </p>
      )}
      <Button type="submit" disabled={pending} className="h-11 w-full">
        {pending ? "Uploading…" : sent ? "Replace proof" : "Send proof of payment"}
      </Button>
    </form>
  );
}
