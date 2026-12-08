import Link from "next/link";
import { business, images, policies } from "@/site.config";
import { BookButton } from "@/components/BookButton";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { Fade, Reveal, RuleDraw, Stagger, StaggerItem } from "@/components/motion";
import { Opener } from "@/components/editorial/Opener";
import { CloseUp } from "@/components/editorial/Spreads";
import { isPlaceholder, offeringsBySetting, servicePath, shown } from "@/lib/site";
import { areaServed, businessId, serviceChannels } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mobile Esthetician in Denton, TX | Facials at Home | Lá Boujee",
  description:
    "Facials, chemical peels, acne treatments, skin care consultations and makeup at your home in the Denton, TX area, from a licensed esthetician. No travel fee.",
  path: "/mobile-service",
});

const steps = [
  { act: "Scene 1", title: "Book a home visit", body: "Book online, or reach me by phone or email." },
  { act: "Scene 2", title: "Share the details", body: "Your address, plus parking, gate codes, or which room you'd like." },
  { act: "Scene 3", title: "I set up", body: "I bring everything the treatment needs." },
  { act: "Scene 4", title: "I pack up", body: "I clean up and pack everything away when we're done." },
];

const ready = [
  "Pick a comfortable room with a little open floor space.",
  "Good lighting helps.",
  "Clean skin helps, but I can remove makeup at the start.",
];

export default function MobileServicePage() {
  const { atHome, studioOnly } = offeringsBySetting();
  const homeNotes = shown([policies.SPACE_NEEDED, policies.PETS_AND_KIDS]);
  const columns = [
    {
      id: "at-home",
      title: "At your home",
      list: atHome,
      note: ["Contact me for travel arrangements.", isPlaceholder(policies.TRAVEL_FEE) ? "" : policies.TRAVEL_FEE].filter(Boolean).join(" "),
    },
    { id: "studio-only", title: "In my studio only", list: studioOnly, note: `${business.LOCATION_NOTE}, ${business.CITY}.` },
  ];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Mobile esthetician in ${business.CITY}, ${business.STATE}`,
            serviceType: "Mobile esthetics",
            description: `Home visits for ${atHome.map((o) => o.label.toLowerCase()).join(", ")}, with no travel fee.`,
            provider: { "@id": businessId },
            areaServed: areaServed(true),
            availableChannel: serviceChannels("mobile"),
            url: `${business.SITE_URL}/mobile-service`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${business.SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Mobile Service", item: `${business.SITE_URL}/mobile-service` },
            ],
          },
        ]}
      />
      <Opener
        kicker="At your home"
        title="Mobile Esthetician"
        standfirst="Home visits with no travel fee. Here's how they work."
        crumbs={[{ href: "/mobile-service", name: "Mobile Service" }]}
        photo={images.comeToYou}
      >
        <BookButton />
      </Opener>

      {/* What can and can't be done at home */}
      <section aria-labelledby="what" className="bg-pearl py-20 text-ink md:py-28">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <Reveal>
            <h2 id="what" className="display max-w-[20ch] text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)]">
              What I can do at your home
            </h2>
            <RuleDraw className="mt-6 w-24 bg-rose" />
          </Reveal>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            {columns.map((c, ci) => (
              <Reveal key={c.id} delay={ci * 0.1}>
                <div className="border-t-2 border-ink pt-4">
                  <h3 className="kicker text-rose-ink">{c.title}</h3>
                  <ul className="mt-2">
                    {c.list.map((o) => (
                      <li key={o.name} className="border-b border-ink/12">
                        <Link href={servicePath(o.service)} className="flex min-h-12 items-center py-2 text-ink transition-colors hover:text-rose-ink">
                          {o.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {c.note ? <p className="mt-4 text-graphite">{c.note}</p> : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works, in four scenes. Two columns on tablets, four on desktop, never a stray tile. */}
      <section aria-labelledby="how" className="bg-pearl-2 py-20 text-ink md:py-28">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <Reveal>
            <p className="kicker text-rose-ink">Step by step</p>
            <h2 id="how" className="display mt-4 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)]">
              How a Home Visit Works
            </h2>
          </Reveal>
          <RuleDraw className="mt-8 bg-ink/25" />
          <Stagger as="ol" className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <StaggerItem as="li" key={s.act} className="border-b border-ink/12 py-6 lg:border-b-0">
                <p className="kicker text-rose-ink">{s.act}</p>
                <h3 className="display mt-3 text-[1.7rem] leading-tight">{s.title}</h3>
                <p className="mt-2 text-graphite">{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <h3 className="display text-[1.9rem] leading-tight">Getting your space ready</h3>
              <Fade className="mt-6 max-w-[460px]">
                <ImageSlot slot={images.luggage} sizes="(min-width: 768px) 460px, 92vw" />
              </Fade>
            </div>
            <div>
              <ul className="border-t-2 border-ink">
                {ready.map((r) => (
                  <li key={r} className="border-b border-ink/12 py-3.5 text-ink">
                    {r}
                  </li>
                ))}
              </ul>
              {homeNotes.length ? (
                <div className="mt-6 space-y-2 text-graphite">
                  {homeNotes.map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <CloseUp title="Book a Home Visit" showContact={false} />
    </>
  );
}
