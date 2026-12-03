# Tasks — Haunted Gallery (MVP)

Deadline: submit before **Sat 5 Dec 2026, 05:00 WIB** (Devpost, Kiroween 2026).

## 1. Scaffold
- [x] 1.1 Create Next.js + TypeScript + Tailwind app in this repo root
- [x] 1.2 Add theme tokens (colors, fonts) and base layout with dark bg
- [x] 1.3 Verify `/.kiro` folder is at repo root and committed

## 2. Data & sample content
- [x] 2.1 Define `Photo` type + sample entries in `src/data/photos.ts`
- [x] 2.2 Drop 8–12 sample Halloween photos into `public/photos/`
      (own photos preferred; otherwise free-license spooky stock)

## 3. Landing page
- [x] 3.1 Hero: name, tagline, description, CTA to /gallery
- [x] 3.2 FogOverlay component + drift animation

## 4. Gallery
- [x] 4.1 PhotoGrid + photo cards (caption, costume name)
- [x] 4.2 Lightbox with prev/next, Esc/arrows, download link
- [x] 4.3 Tombstone placeholder for missing images

## 5. Voting
- [x] 5.1 VoteButton (pumpkin toggle) + localStorage persistence (`hg_votes`, `hg_my_votes`)
- [x] 5.2 TopCostumes podium (top 3)

## 6. Extras
- [x] 6.1 GhostEasterEgg: moon 3x click → ghost overlay; disable toggle; reduced-motion guard
- [x] 6.2 GuestBook form + list with localStorage persistence (`hg_guestbook`)

## 7. Ship
- [x] 7.1 `npm run build` passes; fix all errors
- [x] 7.2 Deploy to Vercel; verify the live URL on mobile + desktop
- [x] 7.3 Record a short demo video (1–2 min) showing: landing → gallery →
      lightbox → voting → easter egg → guest book
- [x] 7.4 Fill the Devpost submission (see SUBMISSION.md) and FINALIZE
      before the deadline — a draft does not count
