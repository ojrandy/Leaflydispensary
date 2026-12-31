"use client";

import { Eye, EyeOff, Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { inputClass } from "@/components/admin/styles";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [visible, setVisible] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");

    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    }).catch(() => undefined);

    if (result?.ok && !result.error) {
      // A full load makes sure the new session cookie is used.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/admin");
      return;
    }
    setError("Sign in failed. Check your details, or wait a few minutes and try again.");
    setPending(false);
  }

  return (
    <form method="post" onSubmit={submit} className="space-y-4">
      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" autoComplete="username" required className={`${inputClass} h-11`} />
      </label>
      <div>
        <label htmlFor="password" className="block text-sm font-medium">Password</label>
        <div className="relative">
          <input id="password" name="password" type={visible ? "text" : "password"} autoComplete="current-password" required className={`${inputClass} h-11 pr-11`} />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="absolute top-1/2 right-1 mt-0.5 -translate-y-1/2 rounded-md p-2 text-muted-foreground hover:text-foreground"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>
      {error && <p role="alert" className="animate-in rounded-lg bg-[#FBE9E7] px-3 py-2 text-sm text-destructive fade-in slide-in-from-top-1">{error}</p>}
      <Button type="submit" disabled={pending} className="h-11 w-full text-sm font-semibold">
        {pending && <Loader2 aria-hidden className="size-4 animate-spin" />}
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
