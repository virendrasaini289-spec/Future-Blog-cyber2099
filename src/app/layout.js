import "./globals.css";
import Nav from "@/components/Nav";

export const metadata = {
  title: "CYBER 2099 — Futuristic Blog",
  description: "Next-generation AI blogs, futuristic concepts and cyberpunk ideas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Nav />
        <div className="tech-line" />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-cyan-500/10 py-8 text-center text-sm text-muted">
          <span className="text-[var(--color-muted)]">CYBER 2099 — built for the future.</span>
        </footer>
      </body>
    </html>
  );
}
