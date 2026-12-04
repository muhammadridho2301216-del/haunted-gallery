import FogOverlay from "@/components/FogOverlay";
import Bats from "@/components/Bats";
import Experience from "@/components/Experience";
import { photos } from "@/data/photos";

export default function GalleryPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <FogOverlay />
      <Bats />

      <section className="relative z-20 mx-auto max-w-6xl px-4 pb-4 pt-28 text-center sm:px-6 sm:pt-32">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-pumpkin">
          Halloween Night · The Full Haunting
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-ghost sm:text-5xl">
          One Night, {photos.length} Costumes, One Crown
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sub sm:text-base">
          Start with the Photo of the Night, battle it out in the contest, watch the
          podium, then sign the crypt wall. And whatever you do... don&apos;t tap the
          moon three times.
        </p>
      </section>

      <Experience />
    </main>
  );
}
