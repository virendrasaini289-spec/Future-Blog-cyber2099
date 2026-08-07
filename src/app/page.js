import Link from "next/link";
import { listBlogs } from "@/lib/blogs";
import BlogCard from "@/components/BlogCard";
import RotatingHeadline from "@/components/RotatingHeadline";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let blogs = [];
  let dbError = null;
  try {
    blogs = await listBlogs({ limit: 3 });
  } catch (err) {
    dbError = err.message;
  }

  return (
    <div>
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 gap-6">
        <RotatingHeadline />
        <p className="max-w-xl text-[var(--color-muted)] text-lg">
          Explore next-generation AI blogs, futuristic concepts, cyberpunk ideas and advanced tech
          innovations — written from the edge of tomorrow.
        </p>
        <Link href="/blogs" className="btn-neon">
          Explore Now
        </Link>
      </section>

      <section className="px-6 md:px-12 pb-24">
        <h2 className="text-center text-3xl md:text-5xl font-bold gradient-text mb-12">
          Latest Transmissions
        </h2>

        {dbError && (
          <p className="max-w-xl mx-auto text-center text-sm text-[var(--color-pink)] panel rounded-xl p-6">
            Could not reach the database yet ({dbError}). Once DATABASE_URL is set and{" "}
            <code>node scripts/init-db.mjs</code> has run, blogs will appear here.
          </p>
        )}

        {!dbError && blogs.length === 0 && (
          <p className="text-center text-[var(--color-muted)]">
            No transmissions yet.{" "}
            <Link href="/admin" className="neon-cyan underline">
              Publish your first blog →
            </Link>
          </p>
        )}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>
    </div>
  );
}
