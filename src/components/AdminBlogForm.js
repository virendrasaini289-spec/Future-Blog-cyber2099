"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import BlogImage from "./BlogImage";

export default function AdminBlogForm({ initialBlog = null }) {
  const router = useRouter();
  const isEdit = !!initialBlog;

  const [title, setTitle] = useState(initialBlog?.title || "");
  const [content, setContent] = useState(initialBlog?.content || "");
  const [images, setImages] = useState(
    (initialBlog?.images || []).map((img) => ({ url: img.url, uploading: false }))
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleFiles(e) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (files.length === 0) return;

    const placeholders = files.map(() => ({ url: null, uploading: true }));
    setImages((prev) => [...prev, ...placeholders]);

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        setImages((prev) => {
          const next = [...prev];
          const idx = next.findIndex((img) => img.uploading && img.url === null);
          if (idx !== -1) next[idx] = { url: data.url, uploading: false };
          return next;
        });
      } catch (err) {
        setError(err.message);
        setImages((prev) => prev.filter((img) => !(img.uploading && img.url === null)));
      }
    }
  }

  function removeImage(idx) {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (images.some((img) => img.uploading)) {
      setError("Please wait for images to finish uploading.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        content: content.trim(),
        imageUrls: images.map((img) => img.url),
      };
      const res = await fetch(isEdit ? `/api/blogs/${initialBlog.id}` : "/api/blogs", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save blog.");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-2xl">
      <label className="flex flex-col gap-1 text-sm text-[var(--color-muted)]">
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="bg-black/30 border border-cyan-500/20 rounded-lg px-3 py-2 text-[var(--color-ink)] outline-none focus-visible:border-[var(--color-cyan)]"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-[var(--color-muted)]">
        Content (HTML allowed)
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={10}
          className="bg-black/30 border border-cyan-500/20 rounded-lg px-3 py-2 text-[var(--color-ink)] outline-none focus-visible:border-[var(--color-cyan)] font-mono text-sm"
        />
      </label>

      <div className="flex flex-col gap-2">
        <span className="text-sm text-[var(--color-muted)]">Images</span>
        <div className="flex flex-wrap gap-3">
          {images.map((img, idx) => (
            <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden panel">
              {img.uploading ? (
                <div className="w-full h-full flex items-center justify-center text-xs text-[var(--color-cyan)]">
                  Uploading…
                </div>
              ) : (
                <>
                  <BlogImage src={img.url} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-[var(--color-pink)] text-xs leading-5"
                    aria-label="Remove image"
                  >
                    ×
                  </button>
                </>
              )}
            </div>
          ))}
          <label className="w-24 h-24 rounded-lg border border-dashed border-cyan-500/30 flex items-center justify-center text-2xl text-[var(--color-cyan)] cursor-pointer hover:border-[var(--color-cyan)]">
            +
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
          </label>
        </div>
      </div>

      {error && <p className="text-sm text-[var(--color-pink)]">{error}</p>}

      <div className="flex gap-4">
        <button type="submit" disabled={saving} className="btn-neon disabled:opacity-50">
          {saving ? "Saving…" : isEdit ? "Save Changes" : "Publish Blog"}
        </button>
      </div>
    </form>
  );
}
