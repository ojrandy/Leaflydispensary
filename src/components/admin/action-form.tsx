"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import type { FormState } from "@/server/admin";

/** Submits to a Server Action by hand, so typed values survive a validation error. */
export function ActionForm({
  action,
  submitLabel,
  className,
  children,
}: {
  action: (formData: FormData) => Promise<FormState>;
  submitLabel: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [state, setState] = useState<FormState>();
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      setState(await action(formData));
    });
  }

  return (
    <form onSubmit={submit} className={className}>
      {children}
      {state && (
        <div role="status" className="text-sm">
          <p>{state.message}</p>
          {Object.entries(state.errors ?? {}).map(([field, messages]) => (
            <p key={field} className="text-destructive">{field}: {messages?.[0]}</p>
          ))}
        </div>
      )}
      <Button type="submit" disabled={pending} className="h-11 px-5">
        {pending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
