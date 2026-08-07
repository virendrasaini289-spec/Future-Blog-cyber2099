import { NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import { listBlogs } from '@/lib/blogs';

export const dynamic = 'force-dynamic';

// GET /api/blogs            -> latest blogs
// GET /api/blogs?q=term     -> search title + content
// GET /api/blogs?limit=3    -> limit results (used by homepage)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.trim();
  const limit = Number(searchParams.get('limit')) || 100;

  try {
    const blogs = await listBlogs({ q, limit });
    return NextResponse.json({ blogs });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// POST /api/blogs  (admin only, enforced by middleware)
export async function POST(request) {
  const sql = getSql();
  const body = await request.json().catch(() => null);
  const title = body?.title?.trim();
  const content = body?.content?.trim();
  const imageUrls = Array.isArray(body?.imageUrls) ? body.imageUrls : [];

  if (!title || !content) {
    return NextResponse.json({ error: 'Title and content are required.' }, { status: 400 });
  }

  try {
    const [blog] = await sql`
      INSERT INTO blogs (title, content) VALUES (${title}, ${content}) RETURNING *
    `;

    for (let i = 0; i < imageUrls.length; i++) {
      await sql`
        INSERT INTO blog_images (blog_id, url, position) VALUES (${blog.id}, ${imageUrls[i]}, ${i})
      `;
    }

    return NextResponse.json({ blog }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
