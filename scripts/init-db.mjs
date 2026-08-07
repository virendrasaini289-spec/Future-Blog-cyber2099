// One-time setup: creates the tables this app needs in your Neon Postgres database.
// Run locally after setting DATABASE_URL in .env.local:
//   node scripts/init-db.mjs
import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

config({ path: '.env.local' });

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to .env.local first.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

async function main() {
  await sql`
    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blog_images (
      id SERIAL PRIMARY KEY,
      blog_id INTEGER NOT NULL REFERENCES blogs(id) ON DELETE CASCADE,
      url TEXT NOT NULL,
      position INTEGER NOT NULL DEFAULT 0
    );
  `;

  console.log('✅ Tables ready: blogs, blog_images');

  const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM blogs`;
  if (count === 0) {
    const [blog] = await sql`
      INSERT INTO blogs (title, content)
      VALUES (
        ${'Artificial Intelligence'},
        ${'<p>More research on the threats and promises of artificial intelligence is reshaping how we think about the future. From neural interfaces to autonomous systems, the next decade of AI will redefine what it means to build, create and live in a connected world.</p>'}
      )
      RETURNING *
    `;
    console.log(`🌱 Seeded one sample blog (id ${blog.id}). Add images from the admin panel.`);
  } else {
    console.log(`ℹ️  ${count} blog(s) already exist — skipping seed.`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
