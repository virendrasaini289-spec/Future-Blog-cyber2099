import { getSql } from "./db";

async function attachImages(sql, blogs) {
  const ids = blogs.map((b) => b.id);
  if (ids.length === 0) return blogs.map((b) => ({ ...b, images: [] }));
  const images = await sql`
    SELECT * FROM blog_images WHERE blog_id = ANY(${ids}) ORDER BY position ASC, id ASC
  `;
  return blogs.map((blog) => ({
    ...blog,
    images: images.filter((img) => img.blog_id === blog.id),
  }));
}

export async function listBlogs({ q, limit = 100 } = {}) {
  const sql = getSql();
  const blogs = q
    ? await sql`
        SELECT * FROM blogs
        WHERE title ILIKE ${"%" + q + "%"} OR content ILIKE ${"%" + q + "%"}
        ORDER BY created_at DESC
        LIMIT ${limit}
      `
    : await sql`
        SELECT * FROM blogs ORDER BY created_at DESC LIMIT ${limit}
      `;
  return attachImages(sql, blogs);
}

export async function getBlogById(id) {
  const sql = getSql();
  const [blog] = await sql`SELECT * FROM blogs WHERE id = ${id}`;
  if (!blog) return null;
  const images = await sql`
    SELECT * FROM blog_images WHERE blog_id = ${id} ORDER BY position ASC, id ASC
  `;
  return { ...blog, images };
}
