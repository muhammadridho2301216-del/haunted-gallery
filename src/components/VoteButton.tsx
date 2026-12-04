"use client";

type Props = {
  count: number;
  voted: boolean;
  onToggle: () => void;
};

export default function VoteButton({ count, voted, onToggle }: Props) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={voted}
      aria-label={voted ? `Remove vote (${count} votes)` : `Vote (${count} votes)`}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-base font-extrabold transition active:scale-90 ${
        voted
          ? "bg-pumpkin text-crypt shadow-glow ring-1 ring-inset ring-white/25"
          : "border border-[var(--glass-border)] bg-white/5 text-bone hover:border-[var(--border-focus)] hover:bg-pumpkin/15 hover:text-pumpkin"
      }`}
    >
      <span aria-hidden className={voted ? "" : "opacity-90"}>🎃</span>
      <span className="tabular-nums">{count}</span>
      <span className="sr-only">{voted ? "Remove vote" : "Vote for this costume"}</span>
    </button>
  );
}
