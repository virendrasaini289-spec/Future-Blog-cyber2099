import { NextResponse } from 'next/server';
import { getSql } from '@/lib/db';
import { getBlogById } from '@/lib/blogs';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  const { id } = await params;
  try {
    const blog = await getBlogById(id);
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found.' }, { status: 404 });
    }
    return NextResponse.json({ blog });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// PUT /api/blogs/:id  (admin only)
export async function PUT(request, { params }) {
  const sql = getSql();
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const title = body?.title?.trim();
  const content = body?.content?.trim();
  const imageUrls = Array.isArray(body?.imageUrls) ? body.imageUrls : null;

  if (!title || !content) {
    return NextResponse.json({ error: 'Title and content are required.' }, { status: 400 });
  }

  try {
    const [blog] = await sql`
      UPDATE blogs SET title = ${title}, content = ${content} WHERE id = ${id} RETURNING *
    `;
    if (!blog) {
      return NextResponse.json({ error: 'Blog not found.' }, { status: 404 });
    }

    if (imageUrls) {
      await sql`DELETE FROM blog_images WHERE blog_id = ${id}`;
      for (let i = 0; i < imageUrls.length; i++) {
        await sql`
          INSERT INTO blog_images (blog_id, url, position) VALUES (${id}, ${imageUrls[i]}, ${i})
        `;
      }
    }

    return NextResponse.json({ blog });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// DELETE /api/blogs/:id  (admin only)
export async function DELETE(_request, { params }) {
  const sql = getSql();
  const { id } = await params;

  try {
    const [deleted] = await sql`DELETE FROM blogs WHERE id = ${id} RETURNING id`;
    if (!deleted) {
      return NextResponse.json({ error: 'Blog not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
