import { business, type Offering } from "@/site.config";
import { isPlaceholder } from "./site";

/**
 * Shared schema.org pieces. Every value comes from site.config.ts, and
 * nothing here is shown on the page: it only describes what the page says.
 */

export const businessId = `${business.SITE_URL}/#business`;

export function postalAddress() {
  return {
    "@type": "PostalAddress",
    ...(isPlaceholder(business.STUDIO_ADDRESS) ? {} : { streetAddress: business.STUDIO_ADDRESS }),
    addressLocality: business.CITY,
    addressRegion: business.STATE,
    postalCode: business.POSTAL_CODE,
    addressCountry: "US",
  };
}

/** The studio as a place, for services done there. */
export function studioPlace() {
  return {
    "@type": "Place",
    name: `${business.name} studio, ${business.LOCATION_NOTE.toLowerCase()}`,
    address: postalAddress(),
  };
}

/**
 * Where a service is offered. Studio-only treatments serve Denton; anything
 * done at home also serves Denton County and the towns she travels to.
 */
export function areaServed(includeHomeVisitArea: boolean) {
  const city = { "@type": "City", name: `${business.CITY}, ${business.STATE}` };
  if (!includeHomeVisitArea) return [city];
  return [
    city,
    { "@type": "AdministrativeArea", name: `${business.SERVICE_COUNTY}, ${business.STATE}` },
    ...business.SERVICE_AREA.filter((t) => t !== business.CITY).map((t) => ({ "@type": "City", name: `${t}, ${business.STATE}` })),
  ];
}

/** Studio and home-visit channels. The home-visit channel is only added where home visits are offered. */
export function serviceChannels(setting: Offering["setting"]) {
  return [
    ...(setting !== "mobile"
      ? [{ "@type": "ServiceChannel", name: `In the studio in ${business.CITY}, ${business.STATE}`, serviceLocation: studioPlace() }]
      : []),
    ...(setting !== "studio"
      ? [{ "@type": "ServiceChannel", name: "Home visit", description: "The esthetician comes to the client's home, with no travel fee." }]
      : []),
  ];
}

/** One Service node for a treatment, with its prices as offers. */
export function offeringSchema(o: Offering, pageUrl: string, offers: { name: string; price: number | null }[]) {
  const home = o.setting !== "studio";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${o.name} in ${business.CITY}, ${business.STATE}`,
    serviceType: o.name,
    description: o.body,
    url: pageUrl,
    provider: { "@id": businessId },
    areaServed: areaServed(home),
    availableChannel: serviceChannels(o.setting),
    ...(offers.length
      ? {
          offers: offers.map((m) => ({
            "@type": "Offer",
            name: m.name,
            ...(m.price === null ? {} : { price: String(m.price), priceCurrency: "USD" }),
          })),
        }
      : {}),
  };
}
