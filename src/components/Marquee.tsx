const ITEMS = [
  "🎃 Vote your favorite",
  "🌙 Photo of the Night",
  "👑 Crown the champion",
  "📖 Sign the crypt wall",
  "🦇 Beware the moon",
  "🕯️ Eight haunted costumes",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div aria-hidden className="relative z-20 -mx-2 mt-4 -rotate-1 overflow-hidden bg-pumpkin py-2.5 shadow-glow">
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="whitespace-nowrap font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-crypt"
              >
                {item} <span className="ml-8 opacity-50">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
