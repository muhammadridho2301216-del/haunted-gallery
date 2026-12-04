import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="relative z-20 border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <span className="brand-mark text-base">
              Haunted<span className="brand-accent">Gallery</span>
            </span>
            <p className="mt-1.5 max-w-xs text-sm text-faint">
              Your Halloween party photos, delivered as a haunted experience.
            </p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm" aria-label="Footer">
            <Link href="/gallery#gallery" className="text-sub transition hover:text-pumpkin">Gallery</Link>
            <Link href="/gallery#spotlight" className="text-sub transition hover:text-pumpkin">Photo of the Night</Link>
            <Link href="/gallery#top-costumes" className="text-sub transition hover:text-pumpkin">Top Costumes</Link>
            <Link href="/gallery#guest-book" className="text-sub transition hover:text-pumpkin">Guest Book</Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-white/5 pt-5 text-center text-xs text-faint">
          Built with Kiro for Kiroween 2026 · Photos belong to their creatures · No ghosts were harmed
        </div>
      </div>
    </footer>
  );
}
