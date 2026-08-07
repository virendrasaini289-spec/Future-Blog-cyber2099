import AdminBlogForm from "@/components/AdminBlogForm";

export default function NewBlogPage() {
  return (
    <div className="px-6 md:px-12 py-16 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold gradient-text mb-10">New Blog</h1>
      <AdminBlogForm />
    </div>
  );
}
