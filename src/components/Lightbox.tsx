"use client";

import { useCallback, useEffect } from "react";
import type { Photo } from "@/data/photos";

type Props = {
  photo: Photo;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const NAV_BTN =
  "glass-panel-strong flex h-11 w-11 items-center justify-center rounded-full text-xl text-bone transition hover:border-[var(--border-focus)] hover:text-pumpkin active:scale-90";

export default function Lightbox({ photo, onClose, onPrev, onNext }: Props) {
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKey]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.costumeName}
    >
      <button
        className="glass-panel-strong absolute right-4 top-4 rounded-full px-4 py-2 text-sm font-semibold text-bone transition hover:border-[var(--border-focus)] hover:text-pumpkin active:scale-95"
        onClick={onClose}
      >
        ✕ Close
      </button>
      <button
        className={`${NAV_BTN} absolute left-3 top-1/2 -translate-y-1/2`}
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous photo"
      >
        ‹
      </button>
      <figure className="max-h-full max-w-3xl text-center" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          alt={photo.costumeName}
          className="mx-auto max-h-[72vh] w-auto rounded-2xl shadow-[0_0_60px_rgba(255,123,28,0.3)] ring-1 ring-white/15"
        />
        <figcaption className="mt-5">
          <div className="font-heading text-2xl font-extrabold tracking-tight text-ghost">{photo.costumeName}</div>
          <div className="mt-1 text-sm text-sub">{photo.caption}</div>
          <a
            href={photo.src}
            download
            className="mt-4 inline-block rounded-full bg-pumpkin px-5 py-2.5 text-sm font-bold text-crypt shadow-glow transition hover:bg-pumpkinhover active:scale-95"
          >
            ⬇ Download photo
          </a>
        </figcaption>
      </figure>
      <button
        className={`${NAV_BTN} absolute right-3 top-1/2 -translate-y-1/2`}
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next photo"
      >
        ›
      </button>
    </div>
  );
}
