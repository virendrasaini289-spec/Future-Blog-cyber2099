import { notFound } from "next/navigation";
import { getBlogById } from "@/lib/blogs";
import AdminBlogForm from "@/components/AdminBlogForm";

export const dynamic = "force-dynamic";

export default async function EditBlogPage({ params }) {
  const { id } = await params;
  const blog = await getBlogById(id).catch(() => null);
  if (!blog) notFound();

  return (
    <div className="px-6 md:px-12 py-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold gradient-text mb-10">Edit Blog</h1>
      <AdminBlogForm initialBlog={blog} />
    </div>
  );
}
