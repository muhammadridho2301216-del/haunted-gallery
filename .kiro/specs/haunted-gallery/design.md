# Design — Haunted Gallery (MVP)

## Architecture
Single Next.js App Router project, no backend. Two routes:
- `/` — landing (static)
- `/gallery` — gallery experience (client components for interactivity)

State:
- Photos: static typed data (`src/data/photos.ts`).
- Votes + guest book: React state hydrated from localStorage on mount,
  written back on every change. Keys: `hg_votes`, `hg_guestbook`.

## Components
| Component | Responsibility |
|---|---|
| `FogOverlay` | Fixed, pointer-events-none fog layers with slow drift animation. |
| `PhotoGrid` | Maps photos to cards; handles grid layout. |
| `Lightbox` | Full-screen viewer; keyboard Esc/arrows; download link. |
| `VoteButton` | Pumpkin toggle button + count; reads/writes vote state via hook. |
| `TopCostumes` | Computes top 3 by vote count; renders podium cards. |
| `GuestBook` | Form + list; validation; localStorage persistence. |
| `GhostEasterEgg` | Moon click counter (3x) → ghost overlay; toggle + reduced-motion guard. |

## Data model
```ts
type Photo = {
  id: string;          // slug, stable — used as vote key
  src: string;         // /photos/xxx.jpg
  caption: string;
  costumeName: string; // e.g. "Vampire Bride"
};
type Votes = Record<string, number>;        // photoId -> count
type MyVotes = Record<string, true>;        // photoId -> I voted
type GuestEntry = { name: string; message: string; ts: number };
```

## Visual design
- Palette: bg #0d0a12 (near-black plum), surface #171221, text #ece7f5,
  accent pumpkin #ff7b1c, ghost #f5f3ff, slime #9dff57 (tiny accents only).
- Fonts: spooky display serif for headings (e.g. "Creepster" is too campy —
  prefer "Pirata One" or a gothic serif), clean sans for body.
- Motion: fog drift 60s loop, candle-glow hover (warm box-shadow), ghost
  fade/scale-in. All animations disabled under `prefers-reduced-motion`.

## Error handling
- Missing photo file → card shows a tombstone placeholder ("RIP photo")
  instead of a broken image.
- localStorage unavailable (private mode) → app still works, state is in-memory only.
