"use client";

import { useEffect, useMemo, useState } from "react";
import { photos } from "@/data/photos";
import PhotoGrid from "@/components/PhotoGrid";
import Lightbox from "@/components/Lightbox";
import TopCostumes from "@/components/TopCostumes";
import GuestBook from "@/components/GuestBook";
import Spotlight from "@/components/Spotlight";
import Marquee from "@/components/Marquee";
import Divider from "@/components/Divider";
import SectionHeading from "@/components/SectionHeading";
import GhostEasterEgg from "@/components/GhostEasterEgg";

type SortMode = "haunted" | "votes" | "az";

const VOTES_KEY = "hg_votes";
const MY_KEY = "hg_my_votes";

export default function Experience() {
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

  const totalVotes = useMemo(
    () => Object.values(votes).reduce((sum, n) => sum + n, 0),
    [votes]
  );

  const current = useMemo(() => (openIdx === null ? null : visible[openIdx] ?? null), [openIdx, visible]);

  return (
    <>
      <GhostEasterEgg />
      <Marquee />

      <div className="relative z-20">
        <Spotlight
          photos={photos}
          votes={votes}
          onOpen={(p) => setOpenIdx(visible.findIndex((v) => v.id === p.id))}
        />
      </div>

      <Divider icon="🎃" />

      {/* ---------- 02 · The Contest ---------- */}
      <section id="gallery" className="relative z-20 mx-auto max-w-6xl scroll-mt-24 px-4 pt-10 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="The Contest"
          title="Vote the Best Costume"
          sub={
            query
              ? `${visible.length} of ${photos.length} contestants match “${query}”.`
              : `${photos.length} contestants, ${totalVotes} votes cast — every pumpkin counts. Search, sort, and crown your favorites.`
          }
        />

        <div className="sticky top-16 z-30 mt-8">
          <div className="glass-panel-strong flex flex-col items-stretch gap-3 rounded-3xl p-3 sm:flex-row sm:items-center sm:rounded-full sm:py-2.5 sm:pl-3 sm:pr-2.5">
            <div className="relative flex-1">
              <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm opacity-70">
                🔍
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search contestants…"
                aria-label="Search costumes"
                className="field rounded-full py-2.5 pl-10"
              />
            </div>
            <div
              className="flex shrink-0 rounded-full bg-black/30 p-1 ring-1 ring-inset ring-white/10"
              role="group"
              aria-label="Sort photos"
            >
              {(
                [
                  ["haunted", "👻 As haunted"],
                  ["votes", "🎃 Most voted"],
                  ["az", "A–Z"],
                ] as [SortMode, string][]
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  onClick={() => setSort(mode)}
                  aria-pressed={sort === mode}
                  className={`flex-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition active:scale-95 sm:flex-none ${
                    sort === mode
                      ? "bg-pumpkin font-bold text-crypt shadow-glow"
                      : "font-medium text-sub hover:bg-white/5 hover:text-bone"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          {visible.length === 0 ? (
            <p className="glass-panel rounded-3xl px-4 py-16 text-center text-sub">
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
        </div>
      </section>

      <Divider icon="🦇" />

      <div className="relative z-20">
        <TopCostumes photos={photos} votes={votes} />
      </div>

      <Divider icon="🕯️" />

      <div className="relative z-20">
        <GuestBook />
      </div>

      {current && openIdx !== null && (
        <Lightbox
          photo={current}
          onClose={() => setOpenIdx(null)}
          onPrev={() => setOpenIdx((openIdx + visible.length - 1) % visible.length)}
          onNext={() => setOpenIdx((openIdx + 1) % visible.length)}
        />
      )}
    </>
  );
}
