"use client";

import type { Photo } from "@/data/photos";
import SectionHeading from "./SectionHeading";

type Props = {
  photos: Photo[];
  votes: Record<string, number>;
};

type Ranked = { photo: Photo; count: number };

function PodiumStep({
  entry,
  rank,
}: {
  entry: Ranked;
  rank: 1 | 2 | 3;
}) {
  const { photo, count } = entry;
  const champion = rank === 1;
  return (
    <div
      className={`relative flex flex-col items-center text-center ${
        champion ? "sm:-mt-10" : "sm:mt-6"
      }`}
    >
      <div
        aria-hidden
        className={`absolute -top-7 z-10 text-4xl drop-shadow-[0_0_16px_rgba(255,123,28,0.65)] ${
          champion ? "animate-flicker text-5xl" : "opacity-90"
        }`}
      >
        {champion ? "👑" : rank === 2 ? "🥈" : "🥉"}
      </div>
      <div
        className={`glass-panel w-full overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 ${
          champion
            ? "border-[var(--border-focus)] shadow-glow"
            : "hover:border-[var(--border-focus)]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.costumeName}
          loading="lazy"
          className={`w-full object-cover object-[center_22%] ${champion ? "aspect-[4/5]" : "aspect-[4/5] sm:aspect-square"}`}
        />
        <div className="p-4">
          {champion && (
            <span className="inline-block rounded-full bg-pumpkin px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-crypt shadow-glow">
              Champion
            </span>
          )}
          <div className={`font-heading font-extrabold tracking-tight text-ghost ${champion ? "mt-2.5 text-xl" : "mt-1 text-base"}`}>
            {photo.costumeName}
          </div>
          <div className="mt-1 truncate text-xs text-sub">{photo.caption}</div>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3.5 py-1.5 text-sm font-bold text-bone ring-1 ring-inset ring-white/10">
            🎃 <span className="tabular-nums">{count}</span> votes
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className={`mt-3 flex w-full items-start justify-center rounded-t-2xl border border-b-0 border-[var(--glass-border)] bg-[var(--bg-elevated)] font-heading font-extrabold text-faint ${
          champion ? "h-16 pt-2.5 text-3xl text-pumpkin" : "h-10 pt-1.5 text-xl"
        }`}
      >
        {rank}
      </div>
    </div>
  );
}

export default function TopCostumes({ photos, votes }: Props) {
  const ranked: Ranked[] = [...photos]
    .map((photo) => ({ photo, count: votes[photo.id] ?? 0 }))
    .sort((a, b) => b.count - a.count);
  const [first, second, third, ...rest] = ranked;
  const podium = [second, first, third].filter(Boolean) as Ranked[];
  const podiumRanks = [2, 1, 3] as const;

  return (
    <section id="top-costumes" className="mx-auto mt-10 max-w-5xl scroll-mt-28 px-4 sm:px-6">
      <SectionHeading
        index="03"
        eyebrow="Podium"
        title="Top Costumes"
        sub="The crowd has spoken — mostly in pumpkin. Rankings move the moment you vote."
      />

      {/* Podium: champion stands tallest in the middle (first on mobile) */}
      <div className="mx-auto mt-24 grid max-w-3xl grid-cols-1 items-end gap-12 sm:grid-cols-3 sm:gap-5">
        <div className="order-1 sm:order-2">
          {first && <PodiumStep entry={first} rank={1} />}
        </div>
        <div className="order-2 sm:order-1">
          {second && <PodiumStep entry={second} rank={2} />}
        </div>
        <div className="order-3">
          {third && <PodiumStep entry={third} rank={3} />}
        </div>
      </div>
      <span className="sr-only">
        Podium order: {podium.map((e, i) => `#${podiumRanks[i]} ${e.photo.costumeName}`).join(", ")}
      </span>

      {/* Runners-up */}
      {rest.length > 0 && (
        <ol className="mx-auto mt-10 max-w-3xl space-y-3">
          {rest.slice(0, 2).map((entry, i) => (
            <li
              key={entry.photo.id}
              className="glass-panel flex items-center gap-3.5 rounded-2xl p-3 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--border-focus)] sm:gap-4 sm:p-3.5"
            >
              <span
                aria-label={`Rank ${i + 4}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 font-heading text-base font-extrabold tabular-nums text-sub ring-1 ring-inset ring-white/10"
              >
                {i + 4}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={entry.photo.src}
                alt={entry.photo.costumeName}
                loading="lazy"
                className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-heading text-[15px] font-bold text-ghost">
                  {entry.photo.costumeName}
                </span>
                <span className="mt-0.5 block truncate text-xs text-sub">{entry.photo.caption}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-black/30 px-3 py-1.5 text-sm font-bold text-bone ring-1 ring-inset ring-white/10">
                🎃 <span className="tabular-nums">{entry.count}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
