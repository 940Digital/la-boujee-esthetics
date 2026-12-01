"use client";

import Script from "next/script";
import { useEffect } from "react";
import { TRACKER_SITE_ID as SITE_ID } from "@/config/analytics";
import { track } from "@/lib/analytics";

const GOOGLE_PROFILE = /^https?:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl|g\.page|share\.google)/i;

/**
 * Loads the tracker, which records calls and texts (lead_submit / phone_click, sms_click), Instagram
 * and Facebook (social_click) and the form (form_start, lead_submit) by itself. It does not know
 * Google profile links, so those are picked up here, for every link on the site.
 * Production only, so local work never lands in Laurel's numbers.
 */
export function Analytics() {
  const enabled = process.env.NODE_ENV === "production";

  useEffect(() => {
    if (!enabled) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      if (GOOGLE_PROFILE.test(link.href)) track("google_profile_click");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [enabled]);

  if (!enabled) return null;
  return <Script src={`https://www.940digital.com/tracker.js?site=${SITE_ID}`} strategy="afterInteractive" />;
}
