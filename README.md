# Forhad Siddique Rajon — Portfolio

Personal site of a software engineer working across backend systems, applied
machine learning and full-stack products.

## Highlights

- **WebGL hero.** A 3D neural network (three.js) with data pulses flowing from
  input to output; it tilts toward the cursor, drifts with scroll, follows the
  theme, and stops rendering when off-screen.
- **Live, interactive demos** inside the work:
  - *Thesis* — an attention heatmap that tracks a gaze point and scores focus,
    echoing the four-model attention framework.
  - *Voice Bridge* — send a message and trace it through client → WebSocket
    gateway → API → PostgreSQL and back (a visual simulation).
  - *CognitivEdge* — drag sliders and watch a SHAP-style breakdown update
    (an illustrative linear model, unit-tested).
- **Cinematic motion.** Pinned horizontal project showcase, letter-by-letter
  name reveal, decoding text, magnetic buttons, a custom cursor with context
  labels, curtain page transitions, scroll-filled timeline.
- **Bento about grid** with a live Dhaka clock and a scrolling stack marquee.
- **Generative cover art** for every project — deterministic SVG per slug.
- **Case studies, not screenshots** at `/work/[slug]`: problem, approach,
  architecture (animated data flow), challenges, outcome, next steps, plus
  per-page link-preview images.
- **⌘K command palette** with fuzzy search; dark and light themes; smooth
  scrolling; reduced-motion and keyboard support throughout.

## Stack

Next.js 16 (App Router, static generation) · React 19 · TypeScript (strict) ·
Tailwind CSS v4 · three.js · Framer Motion · Lenis · next-themes · Vitest · Vercel Analytics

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
