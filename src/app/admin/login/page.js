"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      router.push(searchParams.get("next") || "/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="glow-border panel rounded-2xl p-8 w-full max-w-sm flex flex-col gap-4">
        <h1 className="text-2xl font-bold gradient-text text-center mb-2">Admin Access</h1>

        <label className="flex flex-col gap-1 text-sm text-[var(--color-muted)]">
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="bg-black/30 border border-cyan-500/20 rounded-lg px-3 py-2 text-[var(--color-ink)] outline-none focus-visible:border-[var(--color-cyan)]"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-[var(--color-muted)]">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="bg-black/30 border border-cyan-500/20 rounded-lg px-3 py-2 text-[var(--color-ink)] outline-none focus-visible:border-[var(--color-cyan)]"
          />
        </label>

        {error && <p className="text-sm text-[var(--color-pink)]">{error}</p>}

        <button type="submit" disabled={loading} className="btn-neon mt-2 disabled:opacity-50">
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
