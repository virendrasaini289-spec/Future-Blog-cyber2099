import { listBlogs } from "@/lib/blogs";
import BlogCard from "@/components/BlogCard";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  const blogs = await listBlogs().catch(() => []);

  return (
    <div className="px-6 md:px-12 py-16">
      <h1 className="text-3xl md:text-5xl font-bold gradient-text text-center mb-12">
        All Blogs
      </h1>

      {blogs.length === 0 ? (
        <p className="text-center text-[var(--color-muted)]">No blogs published yet.</p>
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
