import type { Metadata } from "next";
import Link from "next/link";
import {
  OWNER_LOCATION,
  SITE_DOMAIN,
  SITE_URL,
  canonicalUrl,
} from "@/lib/site";

const PAGE_CANONICAL = canonicalUrl("/carlos-eden-lingan-borja");

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Founder & Owner",
  description: `Official publisher identification for ${SITE_DOMAIN}, owned and directed by Carlos Eden Lingan Borja (Charlie Lingan). Editorial standards, brand background, and direct astronomy inquiries.`,
  alternates: { canonical: PAGE_CANONICAL },
  openGraph: {
    type: "profile",
    url: PAGE_CANONICAL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — ${SITE_DOMAIN}`,
    description: `Meet the legal owner and editorial director behind ${SITE_DOMAIN}, our telescope field-of-view simulator, and independent optics comparisons.`,
  },
};

const VENTURES = [
  {
    code: "REF // 01",
    name: "You Minox",
    summary:
      "Digital commerce and niche publishing venture centered on structured product curation and clear buyer education.",
  },
  {
    code: "REF // 02",
    name: "Venzzio",
    summary:
      "Brand-building initiative grounded in transparent customer communication, positioning discipline, and practical utility.",
  },
  {
    code: "REF // 03",
    name: "Proflimsa",
    summary:
      "Commercial operations brand reflecting long-term execution standards, supplier reliability, and accountable management.",
  },
];

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    url: PAGE_CANONICAL,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Legal Owner & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <div className="hud-grid-bg py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Variant 2: Split Editorial Header with Telemetry Identification Panel */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 border border-white/12 bg-[#1c1c1f]/95 p-6 sm:p-9">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 border border-[#969369]/40 bg-[#5a5942]/20 px-3 py-1">
              <span className="h-1.5 w-1.5 bg-[#969369]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d6d3ad]">
                OFFICIAL PUBLISHER PROFILE // E-E-A-T DISCLOSURE
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-white leading-[1.06]">
              Carlos Eden Lingan Borja{" "}
              <span className="text-[#969369]">(Charlie Lingan)</span>
            </h1>
            <p className="text-sm sm:text-base text-[#c8c8d0] leading-relaxed">
              <strong className="text-white">{SITE_DOMAIN}</strong> is owned and
              managed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              , serving as founder, legal owner, and editorial director for the
              publication. Publishing clear authorship and ownership records
              directly supports reader accountability under{" "}
              <strong className="text-white">Google AdSense</strong> standards,
              the{" "}
              <strong className="text-white">
                Amazon Associates Operating Agreement
              </strong>
              , and Google&apos;s{" "}
              <strong className="text-white">E-E-A-T</strong> framework.
            </p>
          </div>

          <aside className="lg:col-span-5 border border-white/12 bg-[#141417] p-5 flex flex-col justify-between space-y-4 font-mono text-xs">
            <div className="space-y-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#969369] border-b border-white/10 pb-2">
                PUBLISHER TELEMETRY
              </p>
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                <span className="text-[#84848e]">LEGAL OWNER</span>
                <span className="text-white text-right">
                  CARLOS EDEN LINGAN BORJA
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                <span className="text-[#84848e]">PUBLIC ALIAS</span>
                <span className="text-white text-right">Charlie Lingan</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                <span className="text-[#84848e]">PROPERTY</span>
                <span className="text-white text-right">{SITE_DOMAIN}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
                <span className="text-[#84848e]">BASE</span>
                <span className="text-white text-right">{OWNER_LOCATION}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#84848e]">CONTACT</span>
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-[#57d6ff] hover:underline text-right"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <Link href="/#simulator" className="btn-reticle w-full">
                Open Telescope Simulator
              </Link>
            </div>
          </aside>
        </header>

        {/* Section 1: Ownership & Editorial Governance */}
        <section className="hud-card p-6 sm:p-8 space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#969369]">
            01 // PUBLISHER RESPONSIBILITY
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Ownership &amp; Editorial Accountability at TelescopeViewPlanner.com
          </h2>
          <p className="text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
            Every optical guide, eyepiece table, and simulation preset on{" "}
            {SITE_DOMAIN} is published under the direct responsibility of{" "}
            <strong className="text-white">CARLOS EDEN LINGAN BORJA</strong>{" "}
            (Charlie Lingan). Clear publisher identification lets amateur
            astronomers verify who maintains the calculations, how hardware
            comparisons are reviewed, and how commercial relationships are
            disclosed across the entire domain.
          </p>
          <p className="text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
            Monetization through advertising and qualifying Amazon links never
            overrides optical physics or honest drawback reporting. Whenever a
            popular department-store telescope suffers from an unstable tripod,
            a cramped plastic focuser, or unrealistic magnification marketing,
            our editorial policy calls those shortcomings out plainly so
            beginners avoid costly first-scope mistakes.
          </p>
        </section>

        {/* Section 2: Niche Mission */}
        <section className="hud-card p-6 sm:p-8 space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#969369]">
            02 // ASTRONOMY PROJECT MISSION
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Why TelescopeViewPlanner.com Simulates Magnification, TFOV &amp;
            Exit Pupil
          </h2>
          <p className="text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
            First-time telescope shoppers frequently face confusing focal
            ratios, exaggerated box power claims, and edited long-exposure
            nebula photos that bear little resemblance to live eyepiece views.
            {SITE_DOMAIN} was built to close that expectation gap by modeling
            magnification, true field of view (TFOV), exit pupil, Dawes&apos;
            limit, and apparent angular size for Saturn, Jupiter, Mars, the
            Moon, and Messier targets before a single dollar is spent on glass.
          </p>
          <p className="text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
            Alongside the interactive simulator, our hardware analyses examine
            verifiable Celestron, Sky-Watcher, ZWO, and Meade instruments—from
            8-inch Dobsonians and Maksutov-Cassegrains to smart live-stacking
            rigs and wide-field eyepieces. The goal is practical clarity: match
            each observer&apos;s backyard Bortle sky class, portability limits,
            and budget to optics that deliver genuinely rewarding nights under
            the stars while saving both time and money.
          </p>
        </section>

        {/* Section 3 + 4: Asymmetric 2-Column Layout (Variant 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Business Trajectory Credential Card */}
          <section className="lg:col-span-7 hud-card p-6 sm:p-8 space-y-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#969369]">
              03 // ENTREPRENEURIAL TRACK RECORD
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              Entrepreneurial Foundations Supporting TelescopeViewPlanner.com
            </h2>
            <p className="text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
              Beyond astronomy publishing, Charlie Lingan is a digital
              entrepreneur dedicated to building durable consumer brands and
              decision-focused web properties. His hands-on commercial
              trajectory spans established brands such as{" "}
              <strong className="text-white">You Minox</strong>,{" "}
              <strong className="text-white">Venzzio</strong>, and{" "}
              <strong className="text-white">Proflimsa</strong>, bringing
              real-world product evaluation and operational rigor to every guide
              hosted on {SITE_DOMAIN}.
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1">
              {VENTURES.map((venture) => (
                <div
                  key={venture.name}
                  className="border border-white/10 bg-[#151518] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-base font-bold text-white">
                      {venture.name}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#969369]">
                      {venture.code}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#a6a6ae] leading-relaxed">
                    {venture.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Right Column: Official Founder Site Reference + Direct Contact */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <section className="hud-card p-6 sm:p-7 space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#969369]">
                04 // FOUNDER REFERENCE
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Background Profile of the TelescopeViewPlanner.com Founder
              </h2>
              <p className="text-sm text-[#cfcfd8] leading-relaxed">
                Observers, hardware brands, and partners who want to review the
                broader publishing philosophy, active digital projects, and
                entrepreneurial path behind {SITE_DOMAIN} can{" "}
                <a
                  href="https://charlielingan.com"
                  className="text-[#57d6ff] font-medium underline decoration-[#57d6ff]/50 underline-offset-4 hover:text-white transition-colors"
                >
                  learn more about Charlie Lingan
                </a>{" "}
                on his official personal site.
              </p>
            </section>

            <section className="hud-card p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#969369]">
                  05 // OFFICIAL CORRESPONDENCE
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Contact TelescopeViewPlanner.com for Optical Updates &amp;
                  Inquiries
                </h2>
                <p className="text-sm text-[#cfcfd8] leading-relaxed">
                  Spot an updated focal-length specification on a Celestron or
                  Sky-Watcher tube, want to propose a new eyepiece preset for
                  the simulator, or need to discuss commercial and editorial
                  matters? Reach out directly by email.
                </p>
              </div>

              <div className="border border-[#969369]/35 bg-[#151518] p-4 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369]">
                  DIRECT OWNER EMAIL
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="font-mono text-sm sm:text-base text-[#57d6ff] hover:underline break-all inline-block"
                >
                  info@charlielingan.com
                </a>
              </div>
            </section>
          </div>
        </div>

        {/* Bottom Governance Navigation */}
        <nav
          aria-label="TelescopeViewPlanner policy and reference pages"
          className="border border-white/12 bg-[#1a1a1d] p-5 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="font-mono text-xs text-[#9a9aa4]">
            Related transparency records for {SITE_DOMAIN}:
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/about/" className="btn-reticle-ghost">
              Methodology
            </Link>
            <Link href="/affiliate-disclosure/" className="btn-reticle-ghost">
              Affiliate Disclosure
            </Link>
            <Link href="/legal-notice/" className="btn-reticle-ghost">
              Legal Notice
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
