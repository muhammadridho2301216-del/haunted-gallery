export default function FogOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <div className="absolute -left-1/4 top-1/4 h-72 w-[150%] rounded-full bg-white/5 blur-3xl animate-fog" />
      <div className="absolute -left-1/4 top-2/3 h-80 w-[150%] rounded-full bg-white/[0.04] blur-3xl animate-fogslow" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-crypt to-transparent" />
    </div>
  );
}
