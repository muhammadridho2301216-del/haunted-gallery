"use client";

import type { Photo } from "@/data/photos";

type Props = {
  photos: Photo[];
  votes: Record<string, number>;
};

const medals = ["👑", "🥈", "🥉"];

export default function TopCostumes({ photos, votes }: Props) {
  const top = [...photos]
    .sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0))
    .slice(0, 3);

  return (
    <section className="mx-auto mt-14 max-w-5xl px-4">
      <h2 className="text-center font-display text-3xl tracking-wide text-ghost">
        Top Costumes <span className="animate-flicker inline-block">🕯️</span>
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {top.map((p, i) => (
          <div
            key={p.id}
            className={`rounded-2xl border p-4 text-center ${
              i === 0
                ? "border-pumpkin/60 bg-tomb shadow-[0_0_30px_rgba(255,123,28,0.25)]"
                : "border-white/10 bg-tomb"
            }`}
          >
            <div className="text-3xl" aria-hidden>
              {medals[i]}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.costumeName} className="mx-auto mt-3 h-32 w-full rounded-lg object-cover" />
            <div className="mt-3 font-semibold">{p.costumeName}</div>
            <div className="text-sm text-bone/60">🎃 {votes[p.id] ?? 0} votes</div>
          </div>
        ))}
      </div>
    </section>
  );
}
