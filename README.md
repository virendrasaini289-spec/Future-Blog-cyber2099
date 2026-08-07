# Cyber 2099 — Futuristic Blog (Next.js + Neon + Vercel Blob)

Original Django blog (NovaSystem) ko poori tarah **Next.js** (React + backend API routes) me
convert kiya gaya hai, taaki Vercel par ek hi project me frontend + backend dono deploy ho sake.

## Stack

- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS v4 — same cyan/pink cyberpunk theme
- **Backend:** Next.js API Routes (`/src/app/api/**`) — Vercel serverless functions
- **Database:** Neon Postgres (`@neondatabase/serverless`) — `blogs` + `blog_images` tables
- **Image storage:** Vercel Blob (`@vercel/blob`)
- **Auth:** Single admin account, JWT session in httpOnly cookie (`jose`), route protection via `src/proxy.js`

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in the values below
node scripts/init-db.mjs     # creates tables + seeds your existing "Artificial Intelligence" blog
npm run dev
```

Open http://localhost:3000

## Env vars (`.env.local` for dev, Vercel Project Settings for prod)

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | Vercel → Storage → Create Database → **Neon (Postgres)**. Copy the connection string it gives you. |
| `BLOB_READ_WRITE_TOKEN` | Vercel → Storage → Create Database → **Blob**. Vercel auto-adds this when you connect the store to the project — locally, copy it from the store's `.env.local` tab. |
| `ADMIN_USERNAME` | Choose your own, e.g. `admin` |
| `ADMIN_PASSWORD` | Choose a strong password |
| `SESSION_SECRET` | Any long random string, e.g. run `openssl rand -hex 32` |

## Deploying to Vercel

1. Push this folder to a GitHub repo.
2. On [vercel.com](https://vercel.com), **Add New Project** → import the repo. Framework preset auto-detects as Next.js — no config needed.
3. Before the first deploy (or right after), go to the project's **Storage** tab:
   - Create/connect a **Neon Postgres** database → this auto-fills `DATABASE_URL`.
   - Create/connect a **Blob** store → this auto-fills `BLOB_READ_WRITE_TOKEN`.
4. In **Settings → Environment Variables**, add `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET`.
5. Deploy. Then run the DB setup once, either:
   - Locally, pointed at the same `DATABASE_URL` (pull it with `vercel env pull .env.local`), then `node scripts/init-db.mjs`, or
   - Via Vercel's Neon dashboard / SQL editor, running the same `CREATE TABLE` statements from `scripts/init-db.mjs`.
6. Visit `/admin/login`, sign in, and start publishing blogs — each one supports a title, rich content, and multiple images (shown as an auto-sliding gallery on the blog page, same as the old Django slider).

## Project structure

```
src/
  app/
    page.js              → Home (hero + latest 3 blogs)
    blogs/page.js         → All blogs
    blog/[id]/page.js     → Blog detail (image slider)
    search/page.js        → Search results
    admin/
      login/page.js       → Admin login
      page.js              → Dashboard (list, edit, delete)
      new/page.js          → Create blog
      edit/[id]/page.js    → Edit blog
    api/
      blogs/route.js           → GET list/search, POST create
      blogs/[id]/route.js      → GET one, PUT update, DELETE
      upload/route.js          → POST image → Vercel Blob
      auth/{login,logout,me}/route.js
  components/              → Nav, BlogCard, ImageSlider, AdminBlogForm, etc.
  lib/
    db.js                  → Neon SQL client
    blogs.js               → shared blog queries
    auth.js                → JWT session helpers
  proxy.js                 → protects /admin/* pages and mutating API routes
scripts/init-db.mjs        → one-time table creation + seed
```

## Notes

- The old `speech.html` (speech-to-text demo page) and a few unused Django templates
  (`ironman.html`, `particlbackground.html`, `futureblog.html`) were **not** carried over since
  they weren't wired into real functionality. Say the word if you want speech-to-text rebuilt
  as a page here too (Web Speech API works great client-side, no backend needed for it).
- Blog `content` supports HTML (rendered with `dangerouslySetInnerHTML`), matching how the old
  Django templates rendered `{{ blog.content|safe }}`.
