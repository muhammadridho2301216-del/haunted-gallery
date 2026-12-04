import Link from "next/link";

const NAV = [
  { href: "/gallery#gallery", label: "Gallery" },
  { href: "/gallery#top-costumes", label: "Top Costumes" },
  { href: "/gallery#guest-book", label: "Guest Book" },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="glass-panel-strong border-x-0 border-t-0">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Haunted Gallery — home">
            <span
              aria-hidden
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-pumpkin text-lg shadow-glow"
            >
              🎃
            </span>
            <span className="brand-mark text-lg">
              Haunted<span className="brand-accent">Gallery</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-sub transition hover:bg-white/5 hover:text-bone"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/gallery"
            className="shrink-0 rounded-full bg-pumpkin px-4 py-2 text-sm font-bold text-crypt shadow-glow transition hover:bg-pumpkinhover active:scale-95 sm:px-5"
          >
            Enter the Gallery
          </Link>
        </div>
      </div>
    </header>
  );
}
