"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteBlogButton({ id }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    try {
      await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setLoading(false);
      setConfirming(false);
    }
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-[var(--color-muted)]">Delete?</span>
        <button onClick={handleDelete} disabled={loading} className="text-[var(--color-pink)] font-semibold">
          {loading ? "…" : "Yes"}
        </button>
        <button onClick={() => setConfirming(false)} className="text-[var(--color-muted)]">
          No
        </button>
      </div>
    );
  }

  return (
    <button onClick={() => setConfirming(true)} className="text-sm text-[var(--color-pink)] hover:underline">
      Delete
    </button>
  );
}
