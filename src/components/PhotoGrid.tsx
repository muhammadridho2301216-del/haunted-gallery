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
  votes,
  voted,
  onToggleVote,
  onOpen,
}: {
  photo: Photo;
  votes: number;
  voted: boolean;
  onToggleVote: () => void;
  onOpen: () => void;
}) {
  const [broken, setBroken] = useState(false);

  return (
    <figure className="group overflow-hidden rounded-2xl border border-white/10 bg-tomb transition hover:border-pumpkin/50 hover:shadow-[0_0_35px_rgba(255,123,28,0.25)]">
      <button onClick={onOpen} className="block w-full" aria-label={`View ${photo.costumeName}`}>
        {broken ? (
          <div className="flex h-56 w-full flex-col items-center justify-center bg-black/40 text-bone/60">
            <span className="text-4xl" aria-hidden>🪦</span>
            <span className="mt-2 text-xs">RIP photo</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.src}
            alt={photo.costumeName}
            loading="lazy"
            onError={() => setBroken(true)}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}
      </button>
      <figcaption className="flex items-start justify-between gap-2 p-3">
        <div>
          <div className="font-semibold leading-tight">{photo.costumeName}</div>
          <div className="mt-0.5 text-xs text-bone/60">{photo.caption}</div>
        </div>
        <VoteButton count={votes} voted={voted} onToggle={onToggleVote} />
      </figcaption>
    </figure>
  );
}

export default function PhotoGrid({ photos, votes, myVotes, onToggleVote, onOpen }: Props) {
  return (
    <div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {photos.map((p, i) => (
        <PhotoCard
          key={p.id}
          photo={p}
          votes={votes[p.id] ?? 0}
          voted={!!myVotes[p.id]}
          onToggleVote={() => onToggleVote(p.id)}
          onOpen={() => onOpen(i)}
        />
      ))}
    </div>
  );
}
