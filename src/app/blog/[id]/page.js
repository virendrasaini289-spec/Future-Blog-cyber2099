import { notFound } from "next/navigation";
import { getBlogById } from "@/lib/blogs";
import ImageSlider from "@/components/ImageSlider";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id).catch(() => null);

  if (!blog) notFound();

  const date = new Date(blog.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-5xl font-bold neon-cyan mb-2">{blog.title}</h1>
      <p className="text-[var(--color-muted)] text-sm mb-8">{date}</p>

      <ImageSlider images={blog.images} alt={blog.title} />

      <div
        className="prose prose-invert max-w-none mt-10 text-[var(--color-ink)] leading-relaxed [&_a]:text-[var(--color-cyan)]"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </article>
  );
}
