import { images } from "@/site.config";
import { ImageSlot } from "../ImageSlot";
import { Reveal } from "../motion";

/** The inspiration spread: two film-strip collages, shown whole. */
export function ContactSheet() {
  return (
    <section aria-labelledby="sheet-title" className="bg-pearl-2 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="kicker text-rose-ink">The inspiration</p>
            <h2 id="sheet-title" className="display mt-4 text-[clamp(2.6rem,1.6rem+3.6vw,5rem)] text-ink">
              The Old Hollywood Look
            </h2>
          </div>
          <p className="max-w-[40ch] text-graphite">
            The 1940s and 50s style that inspired Lá Boujee: opera gloves, wide-brim hats and pinned curls.
          </p>
        </Reveal>

        {/* The two collages are 3:2 and 5:4, so 6fr and 5fr columns give them the same height. */}
        <Reveal delay={0.1} className="mt-12">
          <ul className="grid items-start gap-4 md:grid-cols-[6fr_5fr]">
            {images.gallery.map((f) => (
              <li key={f.src} className="bg-[#0d0d0d] shadow-[0_24px_60px_-30px_rgba(18,18,18,0.6)]">
                <ImageSlot slot={f} sizes="(min-width: 768px) 52vw, 92vw" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
