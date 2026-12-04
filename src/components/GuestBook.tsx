"use client";

import { useEffect, useState } from "react";
import SectionHeading from "./SectionHeading";

type Entry = { name: string; message: string; ts: number };

const KEY = "hg_guestbook";

export default function GuestBook() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [hint, setHint] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch {
      /* private mode: in-memory only */
    }
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setHint("The book demands a name, mortal.");
      return;
    }
    setHint("");
    const next = [{ name: name.trim(), message: message.trim().slice(0, 140), ts: Date.now() }, ...entries];
    setEntries(next);
    setName("");
    setMessage("");
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }

  return (
    <section id="guest-book" className="mx-auto mt-10 max-w-3xl scroll-mt-28 px-4 pb-24 sm:px-6">
      <SectionHeading
        index="04"
        eyebrow="Guest Book · Book of the Dead"
        title="Sign the Crypt Wall"
        sub="Carve your name into the wall before you leave... if you leave."
      />

      <form onSubmit={submit} className="glass-panel mt-8 rounded-3xl p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="field"
          />
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 140))}
            placeholder="A message from beyond (max 140 chars)"
            aria-label="Your message"
            className="field"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button className="rounded-full bg-pumpkin px-6 py-2.5 text-sm font-bold text-crypt shadow-glow transition hover:bg-pumpkinhover active:scale-95">
            Sign the book
          </button>
          {hint && <p className="text-sm font-medium text-pumpkin">{hint}</p>}
          <span className="ml-auto text-xs tabular-nums text-faint">{message.length}/140</span>
        </div>
      </form>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
        {entries.map((en, i) => (
          <article
            key={en.ts + "-" + i}
            className={`rounded-2xl bg-[#efe3c8] p-4 text-[#2b2118] shadow-card transition duration-300 hover:rotate-0 ${
              i % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"
            }`}
          >
            <div className="font-heading text-base font-extrabold tracking-tight">{en.name}</div>
            <p className="mt-1 text-sm leading-relaxed">{en.message || "…"}</p>
            <time className="mt-2.5 block text-xs opacity-60">{new Date(en.ts).toLocaleString()}</time>
          </article>
        ))}
        {entries.length === 0 && (
          <p className="glass-panel rounded-2xl px-4 py-8 text-center text-sm text-sub sm:col-span-2">
            No souls have signed yet. Be the first — the book is hungry.
          </p>
        )}
      </div>
    </section>
  );
}
