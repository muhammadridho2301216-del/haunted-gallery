"use client";

import type { Photo } from "@/data/photos";

type Props = {
  photos: Photo[];
  votes: Record<string, number>;
  onOpen: (photo: Photo) => void;
};

export default function Spotlight({ photos, votes, onOpen }: Props) {
  const best = [...photos].sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0))[0];
  if (!best) return null;

  return (
    <section className="mx-auto mt-14 max-w-5xl px-4">
      <h2 className="text-center font-display text-3xl tracking-wide text-ghost">
        Photo of the Night <span className="animate-flicker inline-block">🦇</span>
      </h2>
      <button
        onClick={() => onOpen(best)}
        className="group relative mt-6 block w-full overflow-hidden rounded-3xl border border-pumpkin/40 text-left shadow-[0_0_45px_rgba(255,123,28,0.2)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={best.src}
          alt={best.costumeName}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-96"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5">
          <div className="font-display text-3xl tracking-wide text-ghost">{best.costumeName}</div>
          <div className="mt-1 text-sm text-bone/80">
            {best.caption} · 🎃 {votes[best.id] ?? 0} votes and counting
          </div>
        </div>
      </button>
    </section>
  );
}
