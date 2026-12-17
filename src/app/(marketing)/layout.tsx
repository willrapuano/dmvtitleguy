/**
 * Marketing pages layout - includes NavBar and Footer
 * This wraps all pages in the (marketing) route group
 */

import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { IdentitySchema } from "@/components/IdentitySchema";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <IdentitySchema />
      <NavBar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
      <Footer />
    </div>
  );
}
