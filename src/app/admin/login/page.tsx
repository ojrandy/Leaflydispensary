import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/login-form";
import { store } from "@/config/store";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="grid flex-1 place-items-center p-4">
      <div className="w-full max-w-sm rounded-xl border bg-card p-6">
        <h1 className="mb-4 font-heading text-2xl text-primary">{store.name} dashboard</h1>
        <LoginForm />
      </div>
    </main>
  );
}
