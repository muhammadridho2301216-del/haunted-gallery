export default function Bats() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <span className="absolute top-[12%] left-0 animate-batfly text-2xl opacity-70">🦇</span>
      <span className="absolute top-[22%] left-0 animate-batfly2 text-xl opacity-50">🦇</span>
      <span className="absolute top-[7%] left-0 animate-batfly3 text-lg opacity-60">🦇</span>
    </div>
  );
}
