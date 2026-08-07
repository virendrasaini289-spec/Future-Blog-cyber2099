import Link from "next/link";
import { listBlogs } from "@/lib/blogs";
import DeleteBlogButton from "@/components/DeleteBlogButton";
import LogoutButton from "@/components/LogoutButton";
import BlogImage from "@/components/BlogImage";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const blogs = await listBlogs().catch(() => []);

  return (
    <div className="px-6 md:px-12 py-16 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
        <div className="flex gap-3">
          <Link href="/admin/new" className="btn-neon">+ New Blog</Link>
          <LogoutButton />
        </div>
      </div>

      {blogs.length === 0 ? (
        <p className="text-[var(--color-muted)]">No blogs yet. Publish your first one.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {blogs.map((blog) => (
            <div key={blog.id} className="panel rounded-xl p-4 flex items-center gap-4">
              <BlogImage
                src={blog.images?.[0]?.url}
                alt=""
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold neon-cyan truncate">{blog.title}</h2>
                <p className="text-xs text-[var(--color-muted)]">
                  {new Date(blog.created_at).toLocaleDateString()}
                </p>
              </div>
              <Link href={`/blog/${blog.id}`} className="text-sm text-[var(--color-muted)] hover:text-[var(--color-cyan)]">
                View
              </Link>
              <Link href={`/admin/edit/${blog.id}`} className="text-sm text-[var(--color-cyan)] hover:underline">
                Edit
              </Link>
              <DeleteBlogButton id={blog.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
