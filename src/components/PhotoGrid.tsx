"use client";

import { useState } from "react";
import type { Photo } from "@/data/photos";
import VoteButton from "./VoteButton";

type Props = {
  photos: Photo[];
  votes: Record<string, number>;
  myVotes: Record<string, true>;
  onToggleVote: (id: string) => void;
  onOpen: (index: number) => void;
};

function PhotoCard({
  photo,
  index,
  votes,
  voted,
  onToggleVote,
  onOpen,
}: {
  photo: Photo;
  index: number;
  votes: number;
  voted: boolean;
  onToggleVote: () => void;
  onOpen: () => void;
}) {
  const [broken, setBroken] = useState(false);

  return (
    <figure className="glass-panel group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-[var(--border-focus)] hover:shadow-glow">
      <button onClick={onOpen} className="relative block w-full" aria-label={`View ${photo.costumeName}`}>
        {broken ? (
          <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-black/40 text-sub">
            <span className="text-4xl" aria-hidden>🪦</span>
            <span className="mt-2 text-xs">RIP photo</span>
          </div>
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt={photo.costumeName}
              loading="lazy"
              onError={() => setBroken(true)}
              className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <span className="glass-panel-strong pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-pumpkin">
              Contestant {String(index + 1).padStart(2, "0")}
            </span>
            {voted && (
              <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-pumpkin px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-crypt shadow-glow">
                Your pick
              </span>
            )}
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-ghost opacity-0 backdrop-blur transition duration-500 group-hover:opacity-100">
              View photo
            </span>
          </>
        )}
      </button>
      <figcaption className="p-4 sm:p-5">
        <div className="truncate font-heading text-lg font-extrabold leading-snug tracking-tight text-ghost">
          {photo.costumeName}
        </div>
        <div className="mt-1 text-sm leading-relaxed text-sub">{photo.caption}</div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
          <span className="text-xs font-medium uppercase tracking-widest text-faint">
            {voted ? "Vote counted" : "Tap to crown it"}
          </span>
          <VoteButton count={votes} voted={voted} onToggle={onToggleVote} />
        </div>
      </figcaption>
    </figure>
  );
}

export default function PhotoGrid({ photos, votes, myVotes, onToggleVote, onOpen }: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((p, i) => (
        <PhotoCard
          key={p.id}
          photo={p}
          index={i}
          votes={votes[p.id] ?? 0}
          voted={!!myVotes[p.id]}
          onToggleVote={() => onToggleVote(p.id)}
          onOpen={() => onOpen(i)}
        />
      ))}
    </div>
  );
}
