"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Nav() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    setOpen(false);
  }

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 md:px-12 py-4 backdrop-blur-sm border-b border-cyan-500/10">
      <Link href="/" className="font-[var(--font-display)] text-xl font-bold neon-cyan tracking-widest">
        CYBER 2099
      </Link>

      <ul className="hidden md:flex items-center gap-10 text-sm tracking-wide">
        <li><Link href="/" className="hover:text-[var(--color-pink)] transition-colors">Home</Link></li>
        <li><Link href="/blogs" className="hover:text-[var(--color-pink)] transition-colors">Blogs</Link></li>
        <li><Link href="/admin" className="hover:text-[var(--color-pink)] transition-colors">Admin</Link></li>
      </ul>

      <div className="flex items-center gap-3">
        <form onSubmit={handleSearch} className="hidden sm:flex items-center gap-2 panel rounded-full px-4 py-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blogs..."
            className="bg-transparent outline-none text-sm placeholder:text-[var(--color-muted)] w-36 focus-visible:outline-none"
          />
          <button type="submit" aria-label="Search" className="neon-cyan text-sm">→</button>
        </form>

        <button
          className="md:hidden neon-cyan text-2xl leading-none"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="absolute top-full left-0 right-0 panel border-t border-cyan-500/10 flex flex-col gap-4 p-6 md:hidden">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/blogs" onClick={() => setOpen(false)}>Blogs</Link>
          <Link href="/admin" onClick={() => setOpen(false)}>Admin</Link>
          <form onSubmit={handleSearch} className="flex items-center gap-2 panel rounded-full px-4 py-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blogs..."
              className="bg-transparent outline-none text-sm w-full"
            />
            <button type="submit" className="neon-cyan">→</button>
          </form>
        </div>
      )}
    </nav>
  );
}
