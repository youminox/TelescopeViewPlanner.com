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
  title: `Privacy Policy | ${SITE_DOMAIN}`,
  description: `Privacy Policy for ${SITE_DOMAIN}, detailing data collection, cookies, Google AdSense, Amazon Associates, and AI chat handling.`,
  alternates: { canonical: canonicalUrl("/privacy-policy") },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
      <header className="border border-white/12 bg-[#1c1c1f] p-6 sm:p-8 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
          LEGAL // PRIVACY POLICY
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Privacy Policy
        </h1>
        <p className="font-mono text-xs text-[#9a9aa4]">
          Effective Date: {LAUNCH_DATE} · Publisher: {OWNER_NAME} ({OWNER_LOCATION})
        </p>
      </header>

      <p>
        This Privacy Policy explains how <strong className="text-white">{SITE_DOMAIN}</strong>{" "}
        (owned and operated by <strong className="text-white">{OWNER_NAME}</strong>,
        domiciled in <strong className="text-white">{OWNER_LOCATION}</strong>,
        contact email{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-[#57d6ff] hover:underline">
          {OWNER_EMAIL}
        </a>
        ) collects, uses, and safeguards visitor information.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        1. Information Collected Automatically
      </h2>
      <p>
        Our interactive telescope simulator runs locally in your browser without
        requiring account registration. Standard server telemetry (browser user
        agent, referring URL, approximate timezone used strictly to route
        Amazon links to amazon.com or amazon.es) may be processed to deliver
        fast, localized page performance.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        2. Online AI Astronomy Chat
      </h2>
      <p>
        If you voluntarily use the {SITE_DOMAIN} AI chat assistant, the
        questions you submit, an anonymous browser-generated visitor ID, and the
        current page URL are stored securely on our database so our editorial
        team can monitor answer accuracy and improve astronomy guides. Do not
        enter sensitive personal, financial, or health information into the
        chat box.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        3. Google AdSense &amp; Third-Party Cookies
      </h2>
      <p>
        {SITE_DOMAIN} uses Google AdSense Auto Ads. Google and third-party
        vendors may use cookies to serve ads based on your prior visits to this
        website or other websites. You can opt out of personalized advertising
        at any time through Google Ads Settings or at aboutads.info.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        4. Amazon Associates Affiliate Links
      </h2>
      <p>
        Clicking outbound product buttons directs you to Amazon.com or
        Amazon.es with our affiliate tracking tag attached. Amazon sets and
        governs its own cookies and privacy practices once you leave{" "}
        {SITE_DOMAIN}.
      </p>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        5. Your Privacy Rights &amp; Contact
      </h2>
      <p>
        Visitors from the United States (including California CCPA/CPRA
        residents) and the European Economic Area (GDPR) may request access to
        or deletion of voluntary chat logs or correspondence by emailing{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-[#57d6ff] hover:underline">
          {OWNER_EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
