# Tech Steering — Haunted Gallery

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS for styling
- No backend, no database: all state is client-side (localStorage) or static data files.
- Images: static files in `public/photos/`, referenced from `src/data/photos.ts`.

## Why this stack
- The builder already ships Next.js in production, so velocity is highest here.
- Static/client-only keeps the demo deployable anywhere (Vercel) in minutes —
  important with a <24h deadline.

## Conventions
- Components in `src/components/`, one component per file, PascalCase names.
- Data shapes live in `src/data/` as typed arrays.
- Spooky theme tokens (colors, fonts) centralized in Tailwind config / CSS variables:
  - Background: near-black plum/charcoal
  - Accent: pumpkin orange + ghost white + slime green (sparingly)
  - Display font: a spooky serif/display from Google Fonts; body: clean sans
- Accessibility: jumpscare and animations must respect `prefers-reduced-motion`
  and be disableable via an on-page toggle. Never autoplay loud audio.
- Performance: use `next/image`, lazy-load below-the-fold photos.

## Deployment
- `npm run build` must pass clean. Deploy target: Vercel free tier.
