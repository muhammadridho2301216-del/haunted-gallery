import Link from "next/link";
import FogOverlay from "@/components/FogOverlay";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
      <FogOverlay />
      <div className="relative z-20">
        <div className="text-6xl" aria-hidden>
          🎃
        </div>
        <h1 className="mt-4 font-display text-6xl tracking-wide text-ghost sm:text-7xl">
          Haunted Gallery
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-bone/80">
          Your Halloween party photos, delivered as a haunted experience.
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-bone/60">
          No more boring folder links. Guests browse the night&apos;s photos in a
          fog-drenched gallery, vote for the best costume, and sign the Book of
          the Dead.
        </p>
        <Link
          href="/gallery"
          className="mt-8 inline-block rounded-full bg-pumpkin px-8 py-3 font-semibold text-crypt shadow-[0_0_35px_rgba(255,123,28,0.45)] transition hover:brightness-110"
        >
          Enter the gallery… if you dare
        </Link>
        <div className="mt-12 flex items-center justify-center gap-6 text-xs uppercase tracking-widest text-bone/40">
          <span>🕯️ Browse</span>
          <span>🎃 Vote</span>
          <span>📖 Sign the book</span>
          <span>👻 Beware the moon</span>
        </div>
      </div>
    </main>
  );
}
