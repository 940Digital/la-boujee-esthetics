import Link from "next/link";
import { business, images } from "@/site.config";
import { BookButton } from "@/components/BookButton";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/Reviews";
import { Curtain, Fade, Reveal, RuleDraw } from "@/components/motion";
import { Opener } from "@/components/editorial/Opener";
import { CloseUp } from "@/components/editorial/Spreads";
import { bookingHref, isExternal, lowerFirst, portraitIsPlaceholder, shown } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Laurel Porter, Esthetician in Denton, TX | Lá Boujee",
  description:
    "Meet Laurel Porter, a licensed and insured esthetician in Denton, TX offering facials, peels, waxing and lash lifts in her studio or at your home.",
  path: "/about",
});

/** Turns the booking phrase inside a bio paragraph into a link. */
function withBookingLink(text: string) {
  const phrase = business.OWNER_BIO_BOOKING_TEXT;
  const at = text.indexOf(phrase);
  if (at === -1) return text;
  const href = bookingHref();
  return (
    <>
      {text.slice(0, at)}
      <a
        href={href}
        {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-rose-ink underline decoration-rose-ink/40 underline-offset-4"
      >
        {phrase}
      </a>
      {text.slice(at + phrase.length)}
    </>
  );
}

export default function AboutPage() {
  const bio = shown(business.OWNER_BIO);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${business.SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "About", item: `${business.SITE_URL}/about` },
          ],
        }}
      />
      <Opener
        photo={images.aboutCover}
        kicker="The profile"
        title={`Meet ${business.OWNER_NAME}, Licensed and Insured Esthetician`}
        crumbs={[{ href: "/about", name: "About" }]}
      >
        <BookButton />
      </Opener>

      <section aria-labelledby="story" className="bg-pearl py-20 text-ink md:py-28">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Curtain className={portraitIsPlaceholder() ? "hidden lg:block" : undefined}>
            {/* While the portrait is still the brand panel, phones skip it rather than scroll past an empty frame. */}
            <figure className="mx-auto max-w-[360px] lg:sticky lg:top-28 lg:max-w-none">
              <div className="border border-silver-ink/50 p-2">
                <ImageSlot slot={images.ownerPortrait} sizes="(min-width: 1024px) 420px, 360px" eager />
              </div>
            </figure>
          </Curtain>

          <div>
            <Reveal>
              <h2 id="story" className="display text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)]">
                Behind the Scenes
              </h2>
              <RuleDraw className="mt-6 w-24 bg-rose" />
            </Reveal>
            <Reveal delay={0.1}>
              {/* Her bio (OWNER_BIO in site.config.ts) replaces this whole block once it's filled in. */}
              <div className="mt-8 max-w-[62ch] space-y-5 text-graphite">
                {bio.length ? (
                  bio.map((p, i) => (
                    <p key={p}>
                      {i === 0 ? <span className="dropcap-letter">{p.charAt(0)}</span> : null}
                      {withBookingLink(i === 0 ? p.slice(1) : p)}
                    </p>
                  ))
                ) : (
                  <>
                    <p>
                      <span className="dropcap-letter">I</span>&apos;m {business.OWNER_NAME}, a Texas-licensed and insured esthetician. Lá
                      Boujee Esthetics is a solo practice, so I take care of every client myself.
                    </p>
                    <p>
                      Come see me at my studio, {business.STUDIO_ADDRESS} in {business.CITY}, {lowerFirst(business.LOCATION_NOTE)}, or
                      I&apos;ll bring everything to your home with no travel fee.
                    </p>
                  </>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
                <Link href="/services" className="inline-flex min-h-11 items-center text-rose-ink underline decoration-rose-ink/40 underline-offset-4">
                  Services and prices
                </Link>
                <Link href="/mobile-service" className="inline-flex min-h-11 items-center text-rose-ink underline decoration-rose-ink/40 underline-offset-4">
                  How home visits work
                </Link>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="bg-ink px-6 py-14 md:py-20">
        <Fade className="mx-auto max-w-[1040px]">
          <ImageSlot slot={images.aboutFilm} sizes="(min-width: 1088px) 1040px, 92vw" />
        </Fade>
      </div>

      <Reviews tone="pearl" />
      <CloseUp title={`Book with ${business.OWNER_FIRST_NAME}`} showContact={false} />
    </>
  );
}
