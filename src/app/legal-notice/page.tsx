import type { Metadata } from "next";
import {
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
  canonicalUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Legal Notice & Contact | ${SITE_DOMAIN}`,
  description: `Publisher identification, legal notice, and direct contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: canonicalUrl("/legal-notice") },
};

export default function LegalNoticePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
      <header className="border border-white/12 bg-[#1c1c1f] p-6 sm:p-8 space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
          PUBLISHER IDENTIFICATION // CONTACT
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Legal Notice &amp; Contact
        </h1>
      </header>

      <div className="border border-white/12 bg-[#1a1a1d] p-6 font-mono text-xs sm:text-sm space-y-2">
        <p>
          <span className="text-[#969369]">WEBSITE:</span>{" "}
          <span className="text-white">{SITE_DOMAIN} ({SITE_URL})</span>
        </p>
        <p>
          <span className="text-[#969369]">OWNER / PUBLISHER:</span>{" "}
          <span className="text-white">{OWNER_NAME}</span>
        </p>
        <p>
          <span className="text-[#969369]">DOMICILE:</span>{" "}
          <span className="text-white">{OWNER_LOCATION}</span>
        </p>
        <p>
          <span className="text-[#969369]">EMAIL:</span>{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="text-[#57d6ff] hover:underline">
            {OWNER_EMAIL}
          </a>
        </p>
      </div>

      <h2 className="font-display text-xl font-bold text-white pt-2">
        Editorial &amp; DMCA Inquiries
      </h2>
      <p>
        For optical data corrections, affiliate compliance notices, privacy
        requests, or copyright inquiries, please write directly to{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="text-[#57d6ff] hover:underline">
          {OWNER_EMAIL}
        </a>
        . We review and respond to all legitimate publisher requests promptly.
      </p>
    </div>
  );
}
