# Wai Wai Naing — Portfolio

Personal portfolio site for Wai Wai Naing, Senior Full-Stack Developer.

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (CSS-based theme in `src/index.css`)
- [lucide-react](https://lucide.dev/) for icons
- Mostly static — the one exception is a Vercel serverless function (`api/testimonials.ts`)
  backed by [Neon](https://neon.tech) Postgres: it saves testimonial-form submissions (`POST`)
  and serves approved ones to the live testimonial carousel (`GET`)

## Getting Started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

## Available Scripts

| Command           | Description                                  |
| ------------------ | --------------------------------------------- |
| `npm run dev`       | Start the Vite dev server with hot reload     |
| `npm run build`     | Type-check (`tsc -b`) and build for production |
| `npm run preview`   | Preview the production build locally          |
| `npm run lint`      | Run oxlint over the project                   |

## Project Structure

```
api/
└── testimonials.ts   # Vercel serverless function — POST saves a submission, GET returns approved ones
db/
└── schema.sql         # Run once against Neon to create the testimonial_submissions table
src/
├── components/       # One component per section (Navbar, Hero, Experience, Skills, Testimonial, Contact, Footer)
│   ├── FadeInSection.tsx  # Scroll-triggered fade-in wrapper (IntersectionObserver)
│   └── TestimonialForm.tsx # Form used on the /submit-testimonial page
├── pages/
│   └── SubmitTestimonialPage.tsx # Standalone page for collecting testimonials from coworkers
├── data/
│   └── portfolio.ts  # All page content (name, experience, skills, contact) — edit this to update the site
├── hooks/
│   └── useInView.ts   # IntersectionObserver hook used by FadeInSection
├── types/
│   └── portfolio.ts  # TypeScript types for the content data
├── App.tsx
├── main.tsx
├── submit-testimonial.tsx # Entry point for submit-testimonial.html (separate mini page, no router needed)
└── index.css          # Tailwind import + design tokens (colors, shadows, animations)
```

The site has two HTML entry points (configured in `vite.config.ts`): `index.html` (the portfolio)
and `submit-testimonial.html` (the testimonial request form) — a lightweight alternative to
pulling in a router for one extra page.

## Updating Content

Most page copy — name, experience entries, skills, contact links — lives in
[`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file; no need to touch components.
Testimonials are the exception — see below, they come from the database, not this file.

## Resume

The "Download Resume" button links to `/resume.pdf`. Add your resume PDF to the `public/`
folder as `resume.pdf` before deploying, or update `resumeUrl` in `src/data/portfolio.ts`.

## Testimonial Submission Form

`/submit-testimonial` is a standalone page you can send to coworkers/managers so they can
write a testimonial for you (it's technically served from `submit-testimonial.html` — a second
Vite entry point rather than a router — but a Vercel rewrite in `vercel.json` makes the clean
URL work too; share that one). Submissions save to Neon as **pending**. The site's testimonial
carousel fetches directly from the database (`GET /api/testimonials`, filtered to
`status = 'approved'`) — nothing you haven't explicitly approved is ever fetchable by that
endpoint, so a random submission can never reach the public site on its own.

**One-time setup:**

1. Create a free project at [neon.tech](https://neon.tech).
2. Open the Neon SQL Editor and run the contents of [`db/schema.sql`](db/schema.sql) to create
   the `testimonial_submissions` table.
3. Copy your Neon connection string (starts with `postgres://...`) from the Neon dashboard.
4. Add it as an environment variable named `DATABASE_URL`:
   - **Local dev:** create `.env.local` (already gitignored) with `DATABASE_URL=postgres://...`,
     then run `vercel dev` instead of `npm run dev` so the `/api` route works locally.
   - **Vercel (production):** run `vercel env add DATABASE_URL production` in your terminal and
     paste the connection string when prompted (never commit it to a file).

**Reviewing submissions:** with `DATABASE_URL` in `.env.local` (see above), run:

```bash
npm run testimonials              # all submissions, ordered by sort_order then newest first
npm run testimonials -- pending   # only pending ones
```

Or query `testimonial_submissions` directly in Neon's SQL Editor. To make a submission go live
on the site, just approve it — no file edits or redeploy needed:

```sql
UPDATE testimonial_submissions SET status = 'approved' WHERE id = <id>;
```

It'll appear on the site on next page load (the API response is cached for up to 60 seconds).
Every submission also has a `sort_order` column (default `0`) controlling display order — lower
numbers first, ties broken by newest first:

```sql
UPDATE testimonial_submissions SET sort_order = <n> WHERE id = <id>;
```

Setting `status` back to `'pending'` or `'rejected'` removes it from the carousel again.

## Deployment

This is a standard Vite app — it deploys to [Vercel](https://vercel.com) or
[Netlify](https://netlify.com) with zero extra configuration:

- **Build command:** `npm run build`
- **Output directory:** `dist`

No custom base path or redirects are required.
