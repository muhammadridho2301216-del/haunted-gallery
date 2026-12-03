"use client";

import { useCallback, useEffect } from "react";
import type { Photo } from "@/data/photos";

type Props = {
  photo: Photo;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.costumeName}
    >
      <button
        className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
        onClick={onClose}
      >
        ✕ Close
      </button>
      <button
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"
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
          className="mx-auto max-h-[75vh] w-auto rounded-xl shadow-[0_0_60px_rgba(255,123,28,0.25)]"
        />
        <figcaption className="mt-4">
          <div className="font-display text-2xl tracking-wide text-ghost">{photo.costumeName}</div>
          <div className="mt-1 text-sm text-bone/70">{photo.caption}</div>
          <a
            href={photo.src}
            download
            className="mt-3 inline-block rounded-full bg-pumpkin px-4 py-2 text-sm font-semibold text-crypt hover:brightness-110"
          >
            ⬇ Download photo
          </a>
        </figcaption>
      </figure>
      <button
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"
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
