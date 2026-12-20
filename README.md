# Faidhaa Innovation Hub website

Next.js 14 (App Router) + Tailwind + Framer Motion. Rebuilt in Dec 2026 to the redesign in `reference-designs/`.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things are
- Pages: `src/app/{page,about,services,impact,contact}`
- Header, footer, animation helpers: `src/components/site/`
- Shared copy, project list, contact details, image paths: `src/lib/site-data.ts`
- Design tokens: `src/app/globals.css`, `tailwind.config.js`
- Old URLs (`/projects`, `/join`, `/programs`, `/partners`, `/inclusion`, `/innovation`) redirect in `next.config.mjs`.

## Animations
Headline word-rise, hero photo wipe + parallax, scroll reveals and staggers, count-up stats, clip-path image reveals,
animated case-study filter, sliding topic chips, journey timeline draw, footer wordmark rise, scroll-progress bar and
an animated mobile menu. Everything respects the visitor's "reduce motion" setting.

## Still to supply
- Real logo files: replace `public/brand/logo.svg` and `public/brand/logo-light.svg`.
- Story video: "Watch our story" links to /about until a video URL is added (`src/app/page.tsx`, `HeroStrip storyHref`).
- Street address on the Contact page (TODO in `src/app/contact/page.tsx`).
- The contact form opens the visitor's email app pre-filled; hook it to a form service if you want submissions stored.
