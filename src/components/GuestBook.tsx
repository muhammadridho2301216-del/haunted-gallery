"use client";

import { useEffect, useState } from "react";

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
    <section className="mx-auto mt-16 max-w-3xl px-4 pb-24">
      <h2 className="text-center font-display text-3xl tracking-wide text-ghost">Book of the Dead</h2>
      <p className="mt-2 text-center text-sm text-bone/60">Sign before you leave... if you leave.</p>

      <form onSubmit={submit} className="mt-6 rounded-2xl border border-amber-100/20 bg-[#241b12] p-5 shadow-inner">
        <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="rounded-lg bg-black/30 px-3 py-2 text-sm outline-none ring-pumpkin/50 placeholder:text-bone/40 focus:ring-2"
          />
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 140))}
            placeholder="A message from beyond (max 140 chars)"
            className="rounded-lg bg-black/30 px-3 py-2 text-sm outline-none ring-pumpkin/50 placeholder:text-bone/40 focus:ring-2"
          />
        </div>
        {hint && <p className="mt-2 text-sm text-pumpkin">{hint}</p>}
        <button className="mt-4 w-full rounded-full bg-pumpkin px-4 py-2 text-sm font-semibold text-crypt hover:brightness-110 sm:w-auto">
          Sign the book
        </button>
      </form>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {entries.map((en, i) => (
          <article key={en.ts + "-" + i} className="rotate-[-0.5deg] rounded-lg bg-[#efe3c8] p-4 text-[#2b2118] shadow">
            <div className="font-display text-lg tracking-wide">{en.name}</div>
            <p className="mt-1 text-sm">{en.message || "…"}</p>
            <time className="mt-2 block text-xs opacity-60">{new Date(en.ts).toLocaleString()}</time>
          </article>
        ))}
        {entries.length === 0 && (
          <p className="text-center text-sm text-bone/50 sm:col-span-2">No souls have signed yet. Be the first.</p>
        )}
      </div>
    </section>
  );
}
