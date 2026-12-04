import Link from "next/link";
import FogOverlay from "@/components/FogOverlay";
import Bats from "@/components/Bats";
import Experience from "@/components/Experience";
import { photos } from "@/data/photos";

const heroPhoto = photos.find((p) => p.id === "pumpkin-king") ?? photos[0];

const STATS = [
  { icon: "🎭", label: `${photos.length} haunted contestants` },
  { icon: "🎃", label: "Live community voting" },
  { icon: "👑", label: "One crown to win" },
  { icon: "👻", label: "One suspicious moon" },
];

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <FogOverlay />
      <Bats />

      {/* ---------- Cinematic hero ---------- */}
      <section className="relative flex min-h-svh items-end overflow-hidden sm:items-center">
        {/* Backdrop: featured costume, full bleed */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroPhoto.src}
          alt={heroPhoto.costumeName}
          className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
        />
        <div aria-hidden className="absolute inset-0 bg-crypt/45" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-crypt via-crypt/35 to-crypt/30"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_42%,transparent_30%,rgba(13,10,18,0.55)_100%)]"
        />

        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 pb-28 pt-36 text-center sm:px-6 sm:pb-32">
          <div className="animate-risein">
            <span className="glass-panel-strong inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-pumpkin">
              🎃 Kiroween 2026 · Halloween Night
            </span>
            <h1 className="mt-7 font-display text-[5.2rem] leading-[0.9] tracking-wide text-ghost drop-shadow-[0_0_50px_rgba(255,123,28,0.45)] sm:text-9xl lg:text-[11rem]">
              Haunted
              <span className="block text-pumpkin">Gallery</span>
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-bone sm:text-xl">
              Your Halloween party photos, delivered as a haunted experience —
              part gallery, part costume contest, all fog.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#gallery"
                className="rounded-full bg-pumpkin px-8 py-3.5 text-base font-bold text-crypt shadow-glow transition hover:bg-pumpkinhover active:scale-95"
              >
                Enter the contest
              </Link>
              <Link
                href="#spotlight"
                className="glass-panel-strong rounded-full px-7 py-3.5 text-base font-semibold text-bone transition hover:border-[var(--border-focus)] hover:text-pumpkin active:scale-95"
              >
                🌙 Photo of the Night
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
              {STATS.map((s) => (
                <span
                  key={s.label}
                  className="glass-panel-strong rounded-full px-4 py-2 text-xs font-medium text-bone/90"
                >
                  <span aria-hidden className="mr-1.5">{s.icon}</span>
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden
          className="absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-bone/60"
        >
          <span className="hidden sm:block">Descend into the crypt</span>
          <span className="animate-bounce text-base">⌄</span>
        </div>
      </section>

      {/* ---------- The journey: spotlight → contest → podium → crypt wall ---------- */}
      <Experience />
    </main>
  );
}
