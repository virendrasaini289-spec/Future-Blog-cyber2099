import Link from "next/link";
import BlogImage from "./BlogImage";

function excerpt(html, words = 30) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const parts = text.split(" ");
  return parts.length > words ? parts.slice(0, words).join(" ") + "…" : text;
}

export default function BlogCard({ blog }) {
  const cover = blog.images?.[0]?.url;
  return (
    <article className="panel card-lift rounded-2xl overflow-hidden flex flex-col">
      <BlogImage src={cover} alt={blog.title} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col gap-3 flex-1">
        <h3 className="text-lg font-semibold neon-cyan">{blog.title}</h3>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed flex-1">
          {excerpt(blog.content)}
        </p>
        <Link
          href={`/blog/${blog.id}`}
          className="self-start mt-2 inline-block text-sm px-4 py-1.5 border border-[var(--color-cyan)] text-[var(--color-cyan)] hover:bg-[var(--color-cyan)] hover:text-black transition-colors rounded-full"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
