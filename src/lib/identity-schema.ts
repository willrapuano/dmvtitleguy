import {
  BRAND_SAME_AS,
  PRUITT_TITLE,
  RELATIONSHIP_DISCLOSURE,
  SITE_NAME,
  SITE_URL,
  WILL,
} from "@/lib/brand-identity";

/**
 * Site-wide identity graph: the DMV Title Guy website, Will Rapuano, and Pruitt Title LLC as
 * three distinct entities.
 *
 * 2026-12-17 (Will: "Implement and validate accurate LocalBusiness / Organization JSON-LD across
 * the templates ... accurate Pruitt Title LLC affiliation, Will Rapuano identity, and VA/MD/DC
 * areaServed — no fabricated ratings or unverified street addresses"):
 * - Pruitt Title LLC, the company that provides the title and settlement services, is the only
 *   LocalBusiness. Its address is the office the Google Business Profile shows (BUSINESS_PROFILE).
 * - DMV Title Guy stays a WebSite (Will's personal brand), never a business or a provider.
 * - No ratings, reviews, opening hours or company phone: none is verified here.
 */
export const IDENTITY_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: RELATIONSHIP_DISCLOSURE,
      creator: { "@id": `${WILL.url}#person` },
      publisher: { "@id": `${WILL.url}#person` },
      sameAs: BRAND_SAME_AS,
    },
    {
      "@type": "Person",
      "@id": `${WILL.url}#person`,
      name: WILL.name,
      url: WILL.url,
      image: WILL.image,
      jobTitle: WILL.jobTitle,
      email: WILL.email,
      telephone: WILL.phoneDisplay,
      worksFor: { "@id": PRUITT_TITLE.id },
      sameAs: WILL.sameAs,
    },
    {
      "@type": "LocalBusiness",
      "@id": PRUITT_TITLE.id,
      name: PRUITT_TITLE.name,
      url: PRUITT_TITLE.url,
      address: { "@type": "PostalAddress", ...PRUITT_TITLE.address },
      areaServed: [
        { "@type": "State", name: "Virginia" },
        { "@type": "State", name: "Maryland" },
        { "@type": "AdministrativeArea", name: "District of Columbia" },
      ],
      employee: { "@id": `${WILL.url}#person` },
    },
  ],
};
