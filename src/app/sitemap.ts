import type { MetadataRoute } from "next";
import { business, linkServicePages, onePage, services } from "@/site.config";
import { servicePath } from "@/lib/site";

/** The eight pages. Redirected routes (/chemical-peels, /tinting, /eyelash-lifts, /contact) are left out. Regenerated on every build. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = business.SITE_URL;
  const servicePaths = linkServicePages ? services.map((s) => servicePath(s.slug)) : [];
  const paths = onePage ? [""] : ["", "/services", ...servicePaths, "/mobile-service", "/about", "/book"];
  // Date of the last content change. Bump it when pages change.
  const lastModified = new Date("2026-12-07");
  return paths.map((p) => ({
    url: `${base}${p || "/"}`,
    lastModified,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "/services" || servicePaths.includes(p) ? 0.9 : 0.7,
  }));
}
