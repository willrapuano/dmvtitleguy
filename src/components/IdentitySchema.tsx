import { IDENTITY_SCHEMA } from "@/lib/identity-schema";
import { serializeJsonLd } from "@/lib/json-ld";

/** Site-wide identity JSON-LD (no visible output). See src/lib/identity-schema.ts. */
export function IdentitySchema() {
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(IDENTITY_SCHEMA) }}
    />
  );
}
