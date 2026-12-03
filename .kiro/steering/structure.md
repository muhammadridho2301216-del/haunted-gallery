# Structure Steering — Haunted Gallery

```
/
├── .kiro/
│   ├── steering/            # product.md, tech.md, structure.md
│   └── specs/haunted-gallery/
│       ├── requirements.md
│       ├── design.md
│       └── tasks.md
├── public/
│   └── photos/              # sample/demo photos live here
├── src/
│   ├── app/
│   │   ├── page.tsx         # landing page
│   │   └── gallery/page.tsx # gallery + lightbox + voting + guest book
│   ├── components/
│   │   ├── FogOverlay.tsx
│   │   ├── PhotoGrid.tsx
│   │   ├── Lightbox.tsx
│   │   ├── VoteButton.tsx
│   │   ├── TopCostumes.tsx
│   │   ├── GuestBook.tsx
│   │   └── GhostEasterEgg.tsx
│   └── data/
│       └── photos.ts        # photo list: id, src, caption, costumeName
└── README.md
```

Keep it flat and small — this is a hackathon MVP, not a platform.
