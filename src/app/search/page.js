import { listBlogs } from "@/lib/blogs";
import BlogCard from "@/components/BlogCard";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }) {
  const { q = "" } = await searchParams;
  const blogs = q ? await listBlogs({ q }).catch(() => []) : [];

  return (
    <div className="px-6 md:px-12 py-16">
      <h1 className="text-2xl md:text-4xl font-bold gradient-text text-center mb-12">
        Search results for &ldquo;{q}&rdquo;
      </h1>

      {blogs.length === 0 ? (
        <p className="text-center text-[var(--color-muted)]">No blogs found.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
