import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center px-6">
      <h1 className="text-6xl font-black gradient-text">404</h1>
      <p className="text-[var(--color-muted)]">This transmission does not exist.</p>
      <Link href="/" className="btn-neon">Back to Home</Link>
    </div>
  );
}
