import type { Metadata } from "next";
import Link from "next/link";
import {
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  canonicalUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `About Us & Optical Evaluation Methodology | ${SITE_DOMAIN}`,
  description: `Learn how ${SITE_DOMAIN} calculates telescope magnification, true field of view, Dawes' limit, and evaluates Celestron, Sky-Watcher, ZWO, Svbony, and Meade astronomy gear.`,
  alternates: { canonical: canonicalUrl("/about") },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="border border-white/12 bg-[#1c1c1f] p-6 sm:p-9 space-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
          ABOUT // E-E-A-T OPTICAL METHODOLOGY
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
          About {SITE_DOMAIN} &amp; How We Evaluate Astronomy Gear
        </h1>
        <p className="text-sm sm:text-base text-[#b6b6be] leading-relaxed">
          {SITE_DOMAIN} is an independent English-language astronomy reference
          created to help US stargazers predict real eyepiece views and compare
          telescopes, eyepieces, mounts, filters, and planetary cameras using
          verifiable optical physics rather than inflated box magnification
          claims.
        </p>
      </header>

      <section className="space-y-4 text-sm sm:text-base text-[#cfcfd8] leading-relaxed">
        <h2 className="font-display text-2xl font-bold text-white">
          Our Optical Simulation &amp; Hardware Review Standards
        </h2>
        <p>
          Every magnification, True Field of View (TFOV), exit pupil, Dawes&apos;
          limit, and limiting magnitude figure published on {SITE_DOMAIN} is
          computed from manufacturer optical prescriptions (aperture diameter,
          focal length, focal ratio, central obstruction, and eyepiece apparent
          field of view) adjusted for real-world Bortle 1–9 sky brightness.
        </p>
        <ul className="space-y-2 border-l-2 border-[#969369] pl-4 font-mono text-xs sm:text-sm text-[#dcdce4]">
          <li>
            01 // Real Models Only: We compare actual, commercially verifiable
            equipment from Celestron, Sky-Watcher, ZWO, DWARFLAB, Vaonis,
            Explore Scientific, Baader, Tele Vue, Optolong, Svbony, and Meade.
          </li>
          <li>
            02 // Honest Visual Expectations: We clearly separate live human
            scotopic eyepiece vision from long-exposure astrophotography so
            beginners never expect Hubble color through a 70mm refractor.
          </li>
          <li>
            03 // Mount &amp; Accessory Compatibility: We verify 1.25-inch vs
            2-inch focuser limits, counterweight balance, dew heater power draw,
            and backfocus constraints before recommending upgrades.
          </li>
          <li>
            04 // Editorial Independence: Affiliate commissions via Amazon
            Associates never dictate model rankings or hide mechanical flaws
            such as shaky entry-level tripods or Bird-Jones corrector lenses.
          </li>
        </ul>

        <h2 className="font-display text-2xl font-bold text-white pt-4">
          Ownership &amp; Editorial Contact
        </h2>
        <p>
          {SITE_DOMAIN} is owned and operated by{" "}
          <strong className="text-white">{OWNER_NAME}</strong>, domiciled in{" "}
          <strong className="text-white">{OWNER_LOCATION}</strong>. For
          editorial corrections, optical specification updates, or partnership
          inquiries, contact{" "}
          <a
            href={`mailto:${OWNER_EMAIL}`}
            className="text-[#57d6ff] hover:underline"
          >
            {OWNER_EMAIL}
          </a>
          .
        </p>

        <div className="pt-4 flex flex-wrap gap-3">
          <Link href="/#simulator" className="btn-reticle">
            Launch Optical Simulator
          </Link>
          <Link href="/affiliate-disclosure/" className="btn-reticle-ghost">
            Affiliate Disclosure
          </Link>
        </div>
      </section>
    </div>
  );
}
