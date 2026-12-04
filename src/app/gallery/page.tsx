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
import Spotlight from "@/components/Spotlight";
import Bats from "@/components/Bats";

type SortMode = "haunted" | "votes" | "az";

const VOTES_KEY = "hg_votes";
const MY_KEY = "hg_my_votes";

export default function GalleryPage() {
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [myVotes, setMyVotes] = useState<Record<string, true>>({});
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("haunted");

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

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? photos.filter(
          (p) =>
            p.costumeName.toLowerCase().includes(q) || p.caption.toLowerCase().includes(q)
        )
      : [...photos];
    if (sort === "votes") filtered.sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0));
    if (sort === "az") filtered.sort((a, b) => a.costumeName.localeCompare(b.costumeName));
    return filtered;
  }, [query, sort, votes]);

  const current = useMemo(() => (openIdx === null ? null : visible[openIdx] ?? null), [openIdx, visible]);

  return (
    <main className="relative min-h-screen">
      <FogOverlay />
      <Bats />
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

      <div className="relative z-20 mx-auto mb-8 flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Search costumes…"
          className="w-64 rounded-full bg-white/10 px-4 py-2 text-sm outline-none ring-pumpkin/50 placeholder:text-bone/40 focus:ring-2"
        />
        <div className="flex overflow-hidden rounded-full bg-white/10 text-sm">
          {(
            [
              ["haunted", "👻 As haunted"],
              ["votes", "🎃 Most voted"],
              ["az", "🔤 A–Z"],
            ] as [SortMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              onClick={() => setSort(mode)}
              aria-pressed={sort === mode}
              className={`px-4 py-2 transition ${sort === mode ? "bg-pumpkin font-semibold text-crypt" : "hover:bg-white/10"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-20">
        {visible.length === 0 ? (
          <p className="py-16 text-center text-bone/60">
            🪦 No costumes match that search. The crypt is empty.
          </p>
        ) : (
          <PhotoGrid
            photos={visible}
            votes={votes}
            myVotes={myVotes}
            onToggleVote={toggleVote}
            onOpen={(i) => setOpenIdx(i)}
          />
        )}
        <Spotlight
          photos={photos}
          votes={votes}
          onOpen={(p) => setOpenIdx(visible.findIndex((v) => v.id === p.id))}
        />
        <TopCostumes photos={photos} votes={votes} />
        <GuestBook />
      </div>

      <footer className="relative z-20 border-t border-white/10 py-8 text-center text-xs text-bone/40">
        Haunted Gallery — built with Kiro for Kiroween 2026 · Photos belong to their creatures · No ghosts were harmed
      </footer>

      {current && openIdx !== null && (
        <Lightbox
          photo={current}
          onClose={() => setOpenIdx(null)}
          onPrev={() => setOpenIdx((openIdx + visible.length - 1) % visible.length)}
          onNext={() => setOpenIdx((openIdx + 1) % visible.length)}
        />
      )}
    </main>
  );
}
