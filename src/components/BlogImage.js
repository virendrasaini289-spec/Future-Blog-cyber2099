export default function BlogImage({ src, alt, className = "" }) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(0,247,255,0.15),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(255,0,200,0.15),transparent_60%)] bg-[var(--color-panel)] ${className}`}
      >
        <svg width="40%" height="40%" viewBox="0 0 24 24" fill="none" className="opacity-40">
          <path
            d="M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"
            stroke="#00f7ff"
            strokeWidth="1.2"
          />
          <circle cx="9" cy="10" r="1.6" stroke="#00f7ff" strokeWidth="1.2" />
          <path d="M3 16l5-4 4 3 3-2 6 5" stroke="#ff00c8" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt || ""} className={className} loading="lazy" />;
}
