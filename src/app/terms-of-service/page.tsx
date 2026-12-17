import type { Metadata } from "next";
import {
  LAUNCH_DATE,
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  canonicalUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_DOMAIN}`,
  description: `Terms of Service, optical simulation disclaimer, and solar observation safety terms for ${SITE_DOMAIN}.`,
  alternates: { canonical: canonicalUrl("/terms-of-service") },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
      <header className="border border-white/12 bg-[#1c1c1f] p-6 sm:p-8 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
          LEGAL // TERMS OF SERVICE
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Terms of Service
        </h1>
        <p className="font-mono text-xs text-[#9a9aa4]">
          Effective Date: {LAUNCH_DATE} · Owner: {OWNER_NAME} ({OWNER_LOCATION})
        </p>
      </header>

      <p>
        By accessing or using <strong className="text-white">{SITE_DOMAIN}</strong>,
        owned and operated by <strong className="text-white">{OWNER_NAME}</strong>{" "}
        ({OWNER_LOCATION}, email{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-[#57d6ff] hover:underline">
          {OWNER_EMAIL}
        </a>
        ), you agree to these Terms of Service.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        1. Informational &amp; Simulation Purpose
      </h2>
      <p>
        All eyepiece view simulations, magnification outputs, field of view
        calculators, and product guides are provided for educational and
        planning purposes. Actual backyard views depend on atmospheric seeing,
        transparency, collimation, thermal acclimation, local light pollution,
        and individual visual acuity.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        2. Critical Solar Observing Safety Warning
      </h2>
      <p>
        Never look directly at the Sun through any telescope, finderscope, or
        binoculars without a professionally certified ISO 12312-2 full-aperture
        front solar filter securely mounted and inspected for pinholes.
        Permanent and instantaneous blindness can occur. {SITE_DOMAIN} and{" "}
        {OWNER_NAME} assume no liability for improper equipment operation.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        3. Third-Party Retailers &amp; Pricing
      </h2>
      <p>
        Product specifications, availability, and pricing on Amazon.com and
        Amazon.es change frequently. Always confirm final specifications,
        included accessories, and warranty coverage directly on the retailer
        product listing prior to purchase.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        4. Intellectual Property
      </h2>
      <p>
        All original written guides, tables, simulator software, and visual
        assets on {SITE_DOMAIN} are protected by copyright belonging to{" "}
        {OWNER_NAME}. Brand names and trademarks (such as Celestron,
        Sky-Watcher, Meade, ZWO, Baader, Tele Vue, Explore Scientific, Svbony,
        and Amazon) belong solely to their respective owners.
      </p>
    </div>
  );
}
