"use client";

import type { Photo } from "@/data/photos";
import SectionHeading from "./SectionHeading";

type Props = {
  photos: Photo[];
  votes: Record<string, number>;
  onOpen: (photo: Photo) => void;
};

export default function Spotlight({ photos, votes, onOpen }: Props) {
  const best = [...photos].sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0))[0];
  if (!best) return null;

  return (
    <section id="spotlight" className="mx-auto mt-14 max-w-5xl scroll-mt-28 px-4 sm:px-6">
      <SectionHeading
        index="01"
        eyebrow="Spotlight"
        title="Photo of the Night"
        sub="The current ruler of the crypt, chosen by your votes. Dethrone it in the contest below."
      />
      <button
        onClick={() => onOpen(best)}
        className="group relative mt-8 block w-full overflow-hidden rounded-[2rem] border border-[var(--border-focus)] text-left shadow-glow transition duration-300 hover:shadow-[0_0_45px_rgba(255,123,28,0.35)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={best.src}
          alt={best.costumeName}
          className="h-80 w-full object-cover object-[center_25%] transition duration-700 group-hover:scale-105 sm:h-[26rem]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
        <span className="glass-panel-strong absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-pumpkin sm:left-5 sm:top-5">
          🌙 Leading now
        </span>
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
          <div>
            <div className="font-heading text-3xl font-extrabold tracking-tight text-ghost sm:text-4xl">
              {best.costumeName}
            </div>
            <div className="mt-1.5 text-sm text-bone/85">{best.caption}</div>
          </div>
          <span className="glass-panel-strong inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-bone">
            🎃 <span className="tabular-nums">{votes[best.id] ?? 0}</span> votes
          </span>
        </div>
      </button>
    </section>
  );
}
