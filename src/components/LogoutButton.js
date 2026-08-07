"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 rounded-full border border-cyan-500/30 text-sm text-[var(--color-muted)] hover:text-[var(--color-pink)] hover:border-[var(--color-pink)] transition-colors"
    >
      Logout
    </button>
  );
}
