# Forhad Siddique Rajon — Portfolio

Personal site of a software engineer working across backend systems, applied
machine learning and full-stack products.

## Highlights

- **Live attention field (hero).** A canvas heatmap that tracks a "gaze" point
  from your cursor and scores attention against a board — a small, interactive
  echo of my thesis, which fuses four computer-vision models to measure
  classroom attention. Pure Canvas 2D, no dependencies, pauses off-screen.
- **Case studies, not screenshots.** Every project has a statically generated
  page at `/work/[slug]` covering the problem, approach, architecture,
  challenges, outcome and what I'd do next, with its own link-preview image.
- **Architecture diagrams** rendered from data, with animated data flow.
- **⌘K command palette** with fuzzy search over sections, case studies and
  actions (copy email, switch theme, open profiles).
- Dark and light themes, smooth scrolling (Lenis), reduced-motion support,
  keyboard navigation and a skip link.

## Stack

Next.js 16 (App Router, static generation) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · Framer Motion · Lenis · next-themes · Vitest · Vercel Analytics

## Project structure

```
app/
  page.tsx                 home: hero, highlights, work, experience, skills, contact
  work/[slug]/             case-study pages + per-page OG images
  opengraph-image.tsx      site link preview
  sitemap.ts, robots.ts
components/
  AttentionField.tsx       hero canvas visual
  CommandPalette.tsx       ⌘K palette
  Architecture.tsx         data-flow diagrams
  sections/                home page sections
lib/
  content.ts               all copy and project data — edit this to update the site
  search.ts                fuzzy ranking for the palette (unit-tested)
  projects.ts              lookups and navigation helpers (unit-tested)
tests/                     Vitest unit tests
```

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests
npm run lint
npm run build
```

CI (GitHub Actions) runs type-checking, lint, tests and a production build on
every push and pull request.

## Deploying

Deploy on Vercel and set `NEXT_PUBLIC_SITE_URL` to the production domain so
link previews, the sitemap and structured data use it.
