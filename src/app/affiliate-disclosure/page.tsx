import type { Metadata } from "next";
import {
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  canonicalUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure | ${SITE_DOMAIN}`,
  description: `Official Amazon Associates affiliate disclosure and FTC transparency statement for ${SITE_DOMAIN}.`,
  alternates: { canonical: canonicalUrl("/affiliate-disclosure") },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
      <header className="border border-white/12 bg-[#1c1c1f] p-6 sm:p-8 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
          FTC &amp; AMAZON ASSOCIATES COMPLIANCE
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Amazon Affiliate Disclosure
        </h1>
      </header>

      <div className="border-l-2 border-[#969369] bg-[#1d1d21] p-5 text-white font-medium">
        As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
      </div>

      <p>
        <strong className="text-white">{SITE_DOMAIN}</strong> (owned by{" "}
        <strong className="text-white">{OWNER_NAME}</strong>, domiciled in{" "}
        <strong className="text-white">{OWNER_LOCATION}</strong>, contact{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-[#57d6ff] hover:underline">
          {OWNER_EMAIL}
        </a>
        ) participates in the Amazon Services LLC Associates Program (United
        States) and the Amazon EU Associates Programme (Spain), affiliate
        advertising programs designed to provide a means for sites to earn
        advertising fees by advertising and linking to Amazon.com and Amazon.es.
      </p>

      <p>
        When you click an Amazon link marked with{" "}
        <code>rel=&quot;nofollow sponsored&quot;</code> on our telescope reviews,
        eyepiece guides, or simulator pages and complete a qualifying purchase,
        we may receive a modest commission at zero additional cost to you.
        Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its
        affiliates.
      </p>

      <p>
        Affiliate compensation never influences our optical analysis, pros and
        cons assessments, or hardware rankings. We routinely advise beginners
        away from poorly engineered models even when those models are popular
        Amazon bestsellers.
      </p>
    </div>
  );
}
