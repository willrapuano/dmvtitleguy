"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackAnalyticsEvent } from "@/lib/client-analytics";

// Quote links point at Pruitt Title's TitleCapture tool: hard-coded pages, calculator
// fallbacks and CMS post bodies all use the same host, so match the host, not a path.
function isQuoteToolLink(href: string) {
  try {
    const { hostname } = new URL(href, window.location.href);
    return hostname === "titlecapture.com" || hostname.endsWith(".titlecapture.com");
  } catch {
    return false;
  }
}

/**
 * Records the lead actions that never reach /api/leads, so GA4 can count them as
 * key events:
 *   click_to_call         a tel: link was tapped
 *   click_to_email        a mailto: link was tapped
 *   quote_request_click   a link to the Pruitt Title quote tool (*.titlecapture.com) was clicked
 *   title_quote_interact  the visitor clicked into the TitleCapture quote iframe
 *
 * The iframe is cross-origin, so its own submissions are invisible here. Focus
 * moving into it (window blur with the iframe as activeElement) is the closest
 * signal we can see; it fires once per page view.
 */
export function ContactIntentTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackAnalyticsEvent("click_to_call", { link_url: href, link_text: link.textContent?.trim().slice(0, 80) });
      } else if (href.startsWith("mailto:")) {
        trackAnalyticsEvent("click_to_email", { link_url: href.split("?")[0], link_text: link.textContent?.trim().slice(0, 80) });
      } else if (isQuoteToolLink(href)) {
        trackAnalyticsEvent("quote_request_click", { link_url: href.split("?")[0], link_text: link.textContent?.trim().slice(0, 80) });
      }
    };

    let quoteTracked = false;
    const onBlur = () => {
      if (quoteTracked) return;
      // Blur fires before focus settles on the iframe in some browsers.
      window.setTimeout(() => {
        const active = document.activeElement;
        if (active instanceof HTMLIFrameElement && active.src.includes("titlecapture.com")) {
          quoteTracked = true;
          trackAnalyticsEvent("title_quote_interact", {});
        }
      }, 0);
    };

    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("blur", onBlur);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("blur", onBlur);
    };
  }, [pathname]);

  return null;
}
