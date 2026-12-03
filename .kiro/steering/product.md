# Product Steering — Haunted Gallery

## What this is
Haunted Gallery is a Halloween-themed photo gallery web app for events.
An organizer creates a gallery for a Halloween party/event, uploads photos,
and shares one link. Guests open the link and browse the photos in a spooky,
immersive gallery — no account needed for guests.

Built as a NEW project for the Kiroween 2026 hackathon (Devpost).
Inspired by the organizer workflow of Favora.pics, but written from scratch.

## Target users
- Organizers / photographers running Halloween events (parties, school events, community events in Indonesia and beyond).
- Guests who just want to view, download, and vote on photos.

## Core value
"Your Halloween party photos, delivered as a haunted experience — not a boring folder link."

## MVP scope (must ship)
1. Landing page with project name, tagline, and "Enter the gallery" CTA.
2. Demo gallery page: responsive photo grid with spooky styling (dark theme,
   fog overlay, candle-glow hover, serif display font).
3. Photo lightbox: click a photo to view it large, with caption and download button.
4. Costume contest: guests can vote (heart/pumpkin) on photos; vote counts are
   stored locally (localStorage) and a "Top Costumes" podium shows the top 3.
5. Jumpscare easter egg: a friendly ghost appears after a hidden interaction
   (e.g. clicking the moon 3 times) — with a mute/opt-out toggle.
6. Guest book ("Book of the Dead"): guests leave a name + short message,
   stored locally, displayed as aged-paper cards.
7. Sample content: use placeholder/sample Halloween photos so the demo works
   with zero setup; organizer can swap in real photos by dropping files into
   `public/photos/` and editing `src/data/photos.ts`.

## Out of scope (post-hackathon)
- Real auth, payments, cloud storage, multi-gallery admin.
- Server-side voting (anti-cheat), moderation.

## Rules
- Only NEW code in this repo counts for the hackathon. Do not copy code from
  existing projects (Favora, etc.) — re-implement ideas in original code.
- The `/.kiro` folder must stay at the repo root (hackathon requirement).
