import Link from "next/link";
import {
  CLUSTERS,
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#121214] text-[#a6a6ae] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#969369]">
            OPTICAL OBSERVATORY GUIDE
          </p>
          <p className="font-display text-xl font-bold text-white">
            {SITE_DOMAIN}
          </p>
          <p className="text-sm leading-relaxed text-[#9a9aa4]">
            Independent English-language astronomy reference for US amateur
            observers. Simulate eyepiece magnification, true field of view, and
            apparent planetary size before investing in telescopes, eyepieces,
            mounts, or filters.
          </p>
          <p className="font-mono text-[11px] text-[#7c7c86] pt-2">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying
            purchases.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white mb-4">
            Observing Hubs
          </h3>
          <ul className="space-y-2 text-sm">
            {CLUSTERS.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/${c.slug}/`}
                  className="hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <span className="font-mono text-[10px] text-[#969369]">
                    {c.code}
                  </span>
                  <span>{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white mb-4">
            Trust &amp; Policies
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about/" className="hover:text-white transition-colors">
                About Us &amp; Testing Methodology
              </Link>
            </li>
            <li>
              <Link
                href="/affiliate-disclosure/"
                className="hover:text-white transition-colors"
              >
                Amazon Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy/"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service/"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/legal-notice/"
                className="hover:text-white transition-colors"
              >
                Legal Notice &amp; Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white mb-4">
            Publisher &amp; Editorial Contact
          </h3>
          <p className="text-sm text-[#c6c6ce] font-medium">{OWNER_NAME}</p>
          <p className="text-xs font-mono text-[#8e8e98]">
            Domicile: {OWNER_LOCATION}
          </p>
          <p className="text-xs font-mono text-[#8e8e98]">
            Email:{" "}
            <a
              href={`mailto:${OWNER_EMAIL}`}
              className="text-[#b9b68a] hover:underline"
            >
              {OWNER_EMAIL}
            </a>
          </p>
          <p className="text-xs text-[#7c7c86] pt-2 leading-relaxed">
            Optical calculations use standard thin-lens &amp; Dawes&apos; limit
            equations. Never point any telescope or binocular at the Sun without
            an ISO 12312-2 certified front-aperture solar filter.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#7c7c86]">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="text-[#c6c6ce] hover:text-white underline decoration-[#969369]/60 underline-offset-4 transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/sitemap-index.xml"
              className="hover:text-white transition-colors"
            >
              Sitemap Index
            </a>
            <span>•</span>
            <span>US &amp; ES Geolocation Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
