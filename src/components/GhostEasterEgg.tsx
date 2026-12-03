"use client";

import { useEffect, useRef, useState } from "react";

export default function GhostEasterEgg() {
  const [clicks, setClicks] = useState(0);
  const [show, setShow] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (clicks >= 3 && enabled) {
      setShow(true);
      setClicks(0);
      timer.current = setTimeout(() => setShow(false), 1500);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [clicks, enabled]);

  return (
    <>
      <div className="fixed right-4 top-4 z-40 flex items-center gap-2">
        <button
          onClick={() => setClicks((c) => c + 1)}
          aria-label="The moon. It watches you."
          className="text-3xl transition hover:scale-110"
        >
          🌕
        </button>
        <button
          onClick={() => setEnabled((v) => !v)}
          aria-pressed={!enabled}
          title={enabled ? "Disable ghost visits" : "Enable ghost visits"}
          className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-bone/80 hover:bg-white/20"
        >
          👻 {enabled ? "on" : "off"}
        </button>
      </div>

      {show && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center" role="status">
          <div className="animate-ghostin text-center">
            <div className="text-[10rem] leading-none drop-shadow-[0_0_40px_rgba(245,243,255,0.6)]">👻</div>
            <div className="font-display text-3xl tracking-widest text-ghost">BOO!</div>
          </div>
        </div>
      )}
    </>
  );
}
