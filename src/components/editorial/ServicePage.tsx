import Image from "next/image";
import Link from "next/link";
import { business, type ServiceSlug } from "@/site.config";
import { fill, formatPrice, getService, priceGroupsFor, servicePath } from "@/lib/site";
import type { MenuItem } from "@/site.config";
import { pageMetadata } from "@/lib/seo";
import { offeringSchema } from "@/lib/schema";
import { blurProps } from "@/lib/blur";
import { BookButton } from "../BookButton";
import { ImageSlot } from "../ImageSlot";
import { BeforeAfterSlider } from "../BeforeAfterSlider";
import { PriceGroups, SettingTag } from "../PriceList";
import { JsonLd } from "../JsonLd";
import { Fade, Reveal, RuleDraw, Stagger, StaggerItem } from "../motion";
import { Opener } from "./Opener";
import { CloseUp } from "./Spreads";

/** Section headings that read naturally for each page. */
const copy: Record<ServiceSlug, { about: string; cta: string }> = {
  facials: { about: "Facials and peels", cta: "Book a facial or peel" },
  waxing: { about: "Waxing", cta: "Book a waxing appointment" },
  "brows-and-lashes": { about: "Brows, lashes and makeup", cta: "Book brows, lashes or makeup" },
};

const steps = ["Scene 1", "Scene 2", "Scene 3"];

export function serviceMetadata(slug: ServiceSlug) {
  const s = getService(slug);
  return pageMetadata({ title: fill(s.metaTitle), description: fill(s.metaDescription), path: servicePath(s.slug) });
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = getService(slug);
  const related = s.related.map(getService);
  const groups = priceGroupsFor(slug);
  // Each treatment's prices come from this page's priceMenu groups, so a price only lives in one place.
  const menuItems = groups.flatMap((g) => g.items);
  const findItem = (name: string): MenuItem | undefined => menuItems.find((m) => m.name === name);
  const shownWithTreatments = new Set(s.offerings.flatMap((o) => (o.prices ?? []).map((p) => p.item)));
  // Anything on the menu that no treatment shows still gets the price list below.
  const leftover = groups
    .map((g) => ({ ...g, items: g.items.filter((m) => !shownWithTreatments.has(m.name)) }))
    .filter((g) => g.items.length > 0);
  // Tag each treatment only when the page mixes settings; otherwise the opener already says where.
  const mixed = s.offerings.some((o) => o.setting !== s.offerings[0].setting);
  // Only link to home visits from pages that offer them.
  const hasHomeVisits = s.offerings.some((o) => o.setting !== "studio");
  const url = business.SITE_URL;
  // One Service per treatment: located in Denton, with a home-visit channel only where home visits are offered.
  const pageUrl = `${url}${servicePath(s.slug)}`;
  const schema = [
    ...s.offerings.map((o) =>
      offeringSchema(
        o,
        pageUrl,
        (o.prices ?? []).flatMap((p) => {
          const m = findItem(p.item);
          return m ? [{ name: m.name, price: m.price }] : [];
        }),
      ),
    ),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${url}/` },
        { "@type": "ListItem", position: 2, name: "Services and Prices", item: `${url}/services` },
        { "@type": "ListItem", position: 3, name: s.name, item: `${url}${servicePath(s.slug)}` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />
      <Opener
        kicker={s.where}
        title={fill(s.h1)}
        standfirst={s.benefit}
        crumbs={[
          { href: "/services", name: "Services and Prices" },
          { href: servicePath(s.slug), name: s.name },
        ]}
        photo={s.image}
      >
        <BookButton />
      </Opener>

      {/* What I offer here, with where each one happens */}
      <section aria-labelledby="about-service" className="bg-pearl py-20 text-ink md:py-28">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className={s.detail ? "grid items-center gap-10 md:grid-cols-[1fr_minmax(0,280px)] md:gap-16" : ""}>
            <div>
              <Reveal>
                <h2 id="about-service" className="display max-w-[20ch] text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)]">
                  {copy[s.slug].about}
                </h2>
                <RuleDraw className="mt-6 w-24 bg-rose" />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-8 max-w-[62ch] space-y-4 text-graphite">
                  {s.intro.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
            {s.detail ? (
              <Reveal delay={0.15}>
                <figure className="mx-auto max-w-[280px] md:mx-0">
                  <div className="border border-ink/15 bg-pearl-2 p-2">
                    <ImageSlot slot={s.detail.image} sizes="280px" />
                  </div>
                  {s.detail.caption ? (
                    <figcaption className="mt-3 text-[0.95rem] italic text-graphite">{s.detail.caption}</figcaption>
                  ) : null}
                </figure>
              </Reveal>
            ) : null}
          </div>
          <Stagger as="ul" className="mt-10 grid gap-x-14 border-t-2 border-ink md:grid-cols-2">
            {s.offerings.map((o) => (
              <StaggerItem as="li" key={o.name} className="border-b border-ink/12 py-6 md:[&:last-child:nth-child(odd)]:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h3 className="display text-[1.6rem] leading-tight">{o.name}</h3>
                  {mixed ? <SettingTag setting={o.setting} /> : null}
                </div>
                <p className="mt-2 text-graphite">{o.body}</p>
                {o.prices?.length ? (
                  <dl className="mt-3 space-y-1">
                    {o.prices.map((p) => {
                      const m = findItem(p.item);
                      if (!m) return null;
                      const solo = o.prices!.length === 1 && !p.label;
                      return (
                        <div key={p.item} className="flex items-baseline gap-3">
                          {solo ? (
                            <dt className="sr-only">Price</dt>
                          ) : (
                            <>
                              <dt className="text-[0.95rem] text-ink">{p.label ?? m.name}</dt>
                              <span aria-hidden className="leader flex-1 translate-y-[-3px] border-b border-dotted border-ink/30" />
                            </>
                          )}
                          <dd
                            className={
                              m.price === null ? "text-[0.95rem] italic text-graphite" : "display text-[1.35rem] leading-none text-rose-ink"
                            }
                          >
                            {formatPrice(m)}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                ) : null}
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            {leftover.length === 0 ? (
              <Link href="/services" className="deco-link inline-flex min-h-11 items-center text-rose-ink underline decoration-rose-ink/40 underline-offset-4">
                Full price list
              </Link>
            ) : null}
            {hasHomeVisits ? (
              <Link href="/mobile-service" className="deco-link inline-flex min-h-11 items-center text-rose-ink underline decoration-rose-ink/40 underline-offset-4">
                How home visits work
              </Link>
            ) : null}
          </p>
        </div>
      </section>

      {/* A real client's before and after, always shown as one pair */}
      {s.beforeAfter ? (
        <section aria-labelledby="before-after" className="bg-pearl-2 py-20 text-ink md:py-28">
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <Reveal>
              <h2 id="before-after" className="display text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)]">
                Before and after
              </h2>
              <RuleDraw className="mt-6 w-24 bg-rose" />
            </Reveal>
            <Reveal delay={0.1}>
              <figure className="mt-10 max-w-[1000px]">
                <div className="border border-ink/15 bg-pearl p-2">
                  <BeforeAfterSlider
                    aspect={s.beforeAfter.after.aspect}
                    before={<ImageSlot slot={s.beforeAfter.before} sizes="(min-width: 1080px) 1000px, 100vw" />}
                    after={<ImageSlot slot={s.beforeAfter.after} sizes="(min-width: 1080px) 1000px, 100vw" />}
                  />
                </div>
                <figcaption className="mt-4 text-[0.95rem] italic text-graphite">{s.beforeAfter.caption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Prices not already shown with a treatment, straight from priceMenu */}
      {leftover.length ? (
        <section aria-labelledby="prices-title" className="bg-pearl-2 py-20 text-ink md:py-28">
        <div className="mx-auto max-w-[760px] px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 id="prices-title" className="display text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)]">
              Prices
            </h2>
            <Link href="/services" className="kicker deco-link inline-flex min-h-11 items-center text-rose-ink">
              Full price list
            </Link>
          </Reveal>
          <div className="mt-8">
            <PriceGroups groups={leftover} />
          </div>
        </div>
        </section>
      ) : null}

      {/* What to expect, in three steps */}
      <section aria-labelledby="expect" className="relative overflow-hidden bg-wine py-20 text-pearl md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse 55% 60% at 50% 0%, rgba(212,80,140,0.2), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-10">
          <Reveal className="text-center">
            <p className="kicker text-rose-soft">What to expect</p>
            <h2 id="expect" className="display mt-4 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] italic">
              Your appointment
            </h2>
          </Reveal>
          <Stagger as="ol" className="mt-12 grid md:grid-cols-3">
            {s.expect.map((e, i) => (
              <StaggerItem
                as="li"
                key={e.title}
                className={`px-2 py-7 text-center md:px-8 md:py-4 ${i > 0 ? "border-t border-silver/25 md:border-l md:border-t-0" : ""}`}
              >
                <p className="kicker text-silver">{steps[i]}</p>
                <h3 className="display mt-3 text-[1.9rem] leading-tight">{e.title}</h3>
                <p className="mx-auto mt-3 max-w-[30ch] text-mauve">{e.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* The other two treatment pages */}
      <section aria-labelledby="related" className="bg-pearl-2 py-20 md:py-28">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <Reveal>
            <h2 id="related" className="display text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] text-ink">
              Also on the menu
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 md:gap-4">
            {related.map((r, i) => (
              <Fade key={r.slug} delay={0.08 * i}>
                <Link
                  href={servicePath(r.slug)}
                  className="group relative isolate flex h-full min-h-[160px] flex-col justify-end overflow-hidden bg-ink p-5 text-pearl sm:min-h-[240px] md:min-h-[300px] md:p-8"
                >
                  {/* That page's header photo. Decorative here, since the link is named by its text. */}
                  <Image
                    src={r.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1240px) 580px, 50vw"
                    {...blurProps(r.image.src)}
                    className="-z-20 object-cover opacity-70 transition duration-700 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                  />
                  {/* Stays put on hover, so the words keep their contrast however bright the photo gets. */}
                  <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/70 via-55% to-ink/5" />
                  <span className="[text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
                    <span className="kicker mb-2 hidden text-rose-soft sm:block">{r.where}</span>
                    <h3 className="display text-[1.35rem] leading-tight md:text-[2rem]">{r.navName}</h3>
                    <span className="mt-2 hidden max-w-[40ch] text-[0.95rem] text-pearl/90 sm:block">{r.benefit}</span>
                  </span>
                </Link>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      <CloseUp title={copy[s.slug].cta} showContact={false} />
    </>
  );
}
