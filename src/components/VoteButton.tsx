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
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition ${
        voted
          ? "bg-pumpkin text-crypt shadow-[0_0_18px_rgba(255,123,28,0.55)]"
          : "bg-white/10 text-bone hover:bg-pumpkin/30"
      }`}
    >
      <span aria-hidden>🎃</span>
      <span>{count}</span>
      <span className="sr-only">{voted ? "Remove vote" : "Vote for this costume"}</span>
    </button>
  );
}
