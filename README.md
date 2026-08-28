# Wai Wai Naing — Portfolio

Personal portfolio site for Wai Wai Naing, Senior Full-Stack Developer.

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (CSS-based theme in `src/index.css`)
- [lucide-react](https://lucide.dev/) for icons
- No backend — fully static site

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
src/
├── components/       # One component per section (Navbar, Hero, Experience, Skills, Testimonial, Contact, Footer)
│   └── FadeInSection.tsx  # Scroll-triggered fade-in wrapper (IntersectionObserver)
├── data/
│   └── portfolio.ts  # All page content (name, experience, skills, contact) — edit this to update the site
├── hooks/
│   └── useInView.ts   # IntersectionObserver hook used by FadeInSection
├── types/
│   └── portfolio.ts  # TypeScript types for the content data
├── App.tsx
├── main.tsx
└── index.css          # Tailwind import + design tokens (colors, shadows, animations)
```

## Updating Content

All page copy — name, experience entries, skills, testimonial, contact links — lives in
[`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file; no need to touch components.

## Resume

The "Download Resume" button links to `/resume.pdf`. Add your resume PDF to the `public/`
folder as `resume.pdf` before deploying, or update `resumeUrl` in `src/data/portfolio.ts`.

## Deployment

This is a standard Vite app — it deploys to [Vercel](https://vercel.com) or
[Netlify](https://netlify.com) with zero extra configuration:

- **Build command:** `npm run build`
- **Output directory:** `dist`

No custom base path or redirects are required.
