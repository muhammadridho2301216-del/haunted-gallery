# Requirements — Haunted Gallery (MVP)

## Introduction
A Halloween-themed event photo gallery. Organizers share one link; guests
browse photos in a spooky immersive UI, vote in a costume contest, and sign
the guest book — all without an account.

## Requirements

### 1. Landing page
- WHEN a visitor opens `/`, THE SYSTEM SHALL show the project name
  "Haunted Gallery", the tagline, a short description, and a CTA button
  that navigates to `/gallery`.
- THE SYSTEM SHALL set a spooky first impression (dark theme, fog effect,
  display font) within the first viewport.

### 2. Photo gallery
- WHEN a guest opens `/gallery`, THE SYSTEM SHALL display all photos from
  `src/data/photos.ts` in a responsive grid (2 cols mobile, 3–4 cols desktop).
- EACH photo card SHALL show its caption and costume name.
- WHEN a guest clicks a photo, THE SYSTEM SHALL open a lightbox with the
  large photo, caption, a download link (original file), and prev/next navigation.

### 3. Costume contest voting
- EACH photo card SHALL have a vote button (pumpkin icon) with a live count.
- WHEN a guest votes, THE SYSTEM SHALL increment that photo's count and
  persist votes in localStorage so they survive reloads.
- A guest SHALL be able to vote for multiple photos, but only once per photo
  (clicking again removes the vote).
- THE SYSTEM SHALL show a "Top Costumes" podium with the top 3 photos by votes.

### 4. Jumpscare easter egg
- WHEN a guest clicks the moon icon 3 times, THE SYSTEM SHALL show a friendly
  ghost overlay briefly (max 1.5s) with a soft sound-free animation.
- THE SYSTEM SHALL provide a visible toggle to disable the easter egg and
  SHALL respect `prefers-reduced-motion`.

### 5. Guest book ("Book of the Dead")
- A guest SHALL be able to submit a name (required) and a message (max 140 chars).
- Submissions SHALL persist in localStorage and render as aged-paper cards,
  newest first.
- Empty-name submissions SHALL be rejected with an inline hint.

### 6. Sample content & swap-ability
- THE SYSTEM SHALL ship with sample photos so the demo works with zero setup.
- Replacing sample photos SHALL require only: dropping files into
  `public/photos/` and editing `src/data/photos.ts`.

### 7. Build & deploy
- `npm run build` SHALL pass with no errors.
- THE SYSTEM SHALL be deployable to Vercel as a static/SSR Next.js app with
  no environment variables required.
