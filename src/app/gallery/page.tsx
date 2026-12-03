"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { photos } from "@/data/photos";
import FogOverlay from "@/components/FogOverlay";
import PhotoGrid from "@/components/PhotoGrid";
import Lightbox from "@/components/Lightbox";
import TopCostumes from "@/components/TopCostumes";
import GuestBook from "@/components/GuestBook";
import GhostEasterEgg from "@/components/GhostEasterEgg";

const VOTES_KEY = "hg_votes";
const MY_KEY = "hg_my_votes";

export default function GalleryPage() {
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [myVotes, setMyVotes] = useState<Record<string, true>>({});
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    try {
      const v = localStorage.getItem(VOTES_KEY);
      if (v) setVotes(JSON.parse(v));
      const m = localStorage.getItem(MY_KEY);
      if (m) setMyVotes(JSON.parse(m));
    } catch {
      /* in-memory only */
    }
  }, []);

  function persist(nextVotes: Record<string, number>, nextMy: Record<string, true>) {
    setVotes(nextVotes);
    setMyVotes(nextMy);
    try {
      localStorage.setItem(VOTES_KEY, JSON.stringify(nextVotes));
      localStorage.setItem(MY_KEY, JSON.stringify(nextMy));
    } catch {
      /* ignore */
    }
  }

  function toggleVote(id: string) {
    const mine = { ...myVotes };
    const all = { ...votes };
    if (mine[id]) {
      delete mine[id];
      all[id] = Math.max(0, (all[id] ?? 1) - 1);
    } else {
      mine[id] = true as const;
      all[id] = (all[id] ?? 0) + 1;
    }
    persist(all, mine);
  }

  const current = useMemo(() => (openIdx === null ? null : photos[openIdx]), [openIdx]);

  return (
    <main className="relative min-h-screen">
      <FogOverlay />
      <GhostEasterEgg />

      <header className="relative z-20 mx-auto max-w-6xl px-4 pb-8 pt-14 text-center">
        <Link href="/" className="text-xs uppercase tracking-[0.3em] text-bone/50 hover:text-bone">
          ← back to the entrance
        </Link>
        <h1 className="mt-4 font-display text-5xl tracking-wide text-ghost sm:text-6xl">
          The Haunted Gallery
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-bone/70">
          Halloween Night — every costume immortalized. Tap a photo to view it,
          vote with 🎃 for your favorites, and whatever you do... don&apos;t tap the moon three times.
        </p>
      </header>

      <div className="relative z-20">
        <PhotoGrid
          photos={photos}
          votes={votes}
          myVotes={myVotes}
          onToggleVote={toggleVote}
          onOpen={(i) => setOpenIdx(i)}
        />
        <TopCostumes photos={photos} votes={votes} />
        <GuestBook />
      </div>

      {current && openIdx !== null && (
        <Lightbox
          photo={current}
          onClose={() => setOpenIdx(null)}
          onPrev={() => setOpenIdx((openIdx + photos.length - 1) % photos.length)}
          onNext={() => setOpenIdx((openIdx + 1) % photos.length)}
        />
      )}
    </main>
  );
}
