export default function Divider({ icon = "🎃" }: { icon?: string }) {
  return (
    <div aria-hidden className="relative z-20 mx-auto flex max-w-6xl items-center gap-4 px-4 pt-20 sm:px-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-focus)] to-[var(--border)] opacity-60" />
      <span className="text-xl opacity-80 drop-shadow-[0_0_10px_rgba(255,123,28,0.5)]">{icon}</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--border-focus)] to-[var(--border)] opacity-60" />
    </div>
  );
}
