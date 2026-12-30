"use client";

import { signOut } from "next-auth/react";

export function SignOut() {
  return (
    <button type="button" onClick={() => signOut({ callbackUrl: "/admin/login" })} className="hover:text-accent">
      Sign out
    </button>
  );
}
