"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function StoreError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-md py-16 text-center">
      <h1 className="font-heading text-3xl">Something went wrong</h1>
      <p className="mt-2 text-muted-foreground">The page could not load. Your cart is safe.</p>
      <Button className="mt-6 h-11 px-8" onClick={() => retry()}>Try again</Button>
    </div>
  );
}
