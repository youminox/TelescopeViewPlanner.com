import type { Metadata } from "next";
import Link from "next/link";
import TelescopeViewSimulator from "@/components/TelescopeViewSimulator";
import ApertureComparisonSlider from "@/components/ApertureComparisonSlider";
import { AmazonGearRow } from "@/components/AmazonProductCard";
import { CLUSTER_GEAR } from "@/lib/amazon";
import {
  getFeaturedImageArticles,
  getFeaturedInformationalDTOs,
  getPublishedArticlesByCluster,
} from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Telescope Magnification Calculator, Eyepiece FOV Simulator & Gear Reviews`,
  description:
    "Calculate telescope magnification, true field of view, exit pupil, and apparent planetary size. Compare real Celestron, Sky-Watcher, ZWO, Svbony, and Meade telescopes on Amazon.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Optical View Simulator & Telescope Reviews`,
    description:
      "Simulate Saturn, Jupiter, Mars, and M42 through real telescopes and read field-verified US astronomy gear guides.",
  },
};

const TELEMETRY_ROW_1 = [
  "MAGNIFICATION = FL_SCOPE / FL_EYEPIECE",
  "DAWES' LIMIT = 116 / APERTURE_MM",
  "EXIT PUPIL = APERTURE / MAGNIFICATION",
  "TRUE FOV = AFOV / MAGNIFICATION",
  "MAX USEFUL POWER = 50× PER INCH",
  "CELESTRON NEXSTAR 8SE",
  "SKY-WATCHER CLASSIC 200P",
  "ZWO SEESTAR S50",
];

const TELEMETRY_ROW_2 = [
  "BAADER HYPERION 8–24MM ZOOM",
  "SVBONY REDLINE 68° WIDE-FIELD",
  "EXPLORE SCIENTIFIC 82° WATERPROOF",
  "OPTOLONG L-ENHANCE DUAL-BAND",
  "CELESTRON NEXYZ 3-AXIS ADAPTER",
  "ZWO ASI662MC PLANETARY CMOS",
  "TELRAD REFLEX FINDER",
  "BORTLE CLASS 1 TO 9 PLANNING",
];

const HOME_FAQS = [
  {
    q: "How do I calculate what I can actually see with my telescope and eyepieces?",
    a: "Divide your telescope's focal length (mm) by your eyepiece focal length (mm) to find magnification, then divide the eyepiece's Apparent Field of View (AFOV) by that magnification to get True Field of View (TFOV). Compare the target's angular size—such as Saturn's 42-arcsecond rings or M42's 65-arcminute nebula—against your TFOV in our simulator above.",
  },
  {
    q: "What is the maximum useful magnification of a backyard telescope?",
    a: "Under steady atmospheric seeing, maximum useful visual power is roughly 2× per millimeter of aperture (or 50× per inch). A 70mm refractor tops out near 140×, while an 8-inch (203mm) Dobsonian or Celestron NexStar 8SE cleanly supports 250×–350× on crisp nights before atmospheric turbulence softens the image.",
  },
  {
    q: "Should a beginner buy a Dobsonian, a GoTo SCT, or a smart telescope like the ZWO Seestar S50?",
    a: "Choose an 8-inch Dobsonian (like the Sky-Watcher Classic 200P) for maximum live eyepiece aperture per dollar, a Celestron NexStar 6SE or 8SE if you want motorized planetary tracking in a compact tube, or a ZWO Seestar S50 if you live under Bortle 7–9 city skies and prefer automated live-stacked nebula photos on your phone.",
  },
  {
    q: "Why do deep-sky galaxies and nebulae look gray in an eyepiece instead of colorful Hubble photos?",
    a: "Human night vision relies on scotopic rod cells, which detect subtle brightness gradients rather than red/blue color saturation. Only bright emission nebulae like the Orion Nebula (M42) hint at pale blue-green hues in 8-inch or larger apertures, whereas cameras accumulate photons over minutes to reveal full color.",
  },
];

export default function HomePage() {
  const featuredVisualReviews = getFeaturedImageArticles(20);
  const featuredGuides = getFeaturedInformationalDTOs(9);
  const clusterCounts = Object.fromEntries(
    CLUSTERS.map((c) => [c.slug, getPublishedArticlesByCluster(c.slug).length])
  );

  const featuredAmazonGear = [
    CLUSTER_GEAR.telescopes[0],
    CLUSTER_GEAR["smart-goto-astro"][0],
    CLUSTER_GEAR["eyepieces-optics"][1],
  ];

  return (
    <>
      {/* 1. FORM STUDY HERO + INTERACTIVE TELESCOPE VIEW SIMULATOR */}
      <TelescopeViewSimulator />

      {/* 2. DUAL GPU OPTICAL TELEMETRY MARQUEE (prunex1.com retention cadence) */}
      <div
        aria-hidden="true"
        className="marquee-wrap border-b border-white/10 bg-[#141416] py-3.5 overflow-hidden select-none space-y-2"
      >
        <div className="marquee-track-left gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
          {[...TELEMETRY_ROW_1, ...TELEMETRY_ROW_1].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-4">
              <span>{item}</span>
              <span className="text-white/25">///</span>
            </span>
          ))}
        </div>
        <div className="marquee-track-right gap-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7c7c86]">
          {[...TELEMETRY_ROW_2, ...TELEMETRY_ROW_2].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-4">
              <span>{item}</span>
              <span className="text-[#57d6ff]/40">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. FEATURED VISUAL GALLERY (EXCLUSIVELY THE 20 TRANSACTIONAL ARTICLES WITH VERIFIED <100 KB WEBP PHOTOS) */}
      {featuredVisualReviews.length > 0 ? (
        <section
          id="featured-reviews"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 reveal-on-scroll"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
                FIELD PHOTOGRAPHY // TOP {featuredVisualReviews.length} BUYING GUIDES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Featured Telescope &amp; Optical Gear Reviews
              </h2>
              <p className="text-sm sm:text-base text-[#a6a6ae] max-w-2xl">
                Hands-on specification benchmarks comparing real Celestron,
                Sky-Watcher, ZWO, Baader, Explore Scientific, and Svbony models
                available on Amazon.
              </p>
            </div>
            <Link href="/telescopes/" className="btn-reticle-ghost self-start">
              Browse All Telescope Reviews →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredVisualReviews.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="hud-card group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[3/2] bg-[#111114] overflow-hidden border-b border-white/10">
                  <img
                    src={art.imagePath!}
                    alt={art.imageAlt || art.title}
                    width={960}
                    height={640}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 font-mono text-[9px] uppercase tracking-[0.16em] bg-[#18181a]/90 border border-[#969369]/60 text-[#e6e4c1] px-2 py-0.5">
                    {art.cluster.replace(/-/g, " ")}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-bold text-white group-hover:text-[#57d6ff] transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#a6a6ae] line-clamp-2 leading-relaxed">
                      {art.metaDescription}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-white/8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#969369]">
                    <span>{art.readTimeMinutes} min review</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      Compare →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* 4. INTERACTIVE APERTURE & BORTLE COMPARISON SLIDER */}
      <ApertureComparisonSlider />

      {/* 5. SIX SILO HUBS ARCHITECTURE (CRAWL DEPTH <= 3 CLICKS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 reveal-on-scroll">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
            III // SIX OBSERVING SILO HUBS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Explore by Equipment Category &amp; Celestial Target
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CLUSTERS.map((cluster) => (
            <Link
              key={cluster.slug}
              href={`/${cluster.slug}/`}
              className="hud-card p-6 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#969369] tracking-[0.18em]">
                    HUB {cluster.code}
                  </span>
                  <span className="text-[#57d6ff] border border-[#57d6ff]/30 px-2 py-0.5 text-[10px]">
                    {clusterCounts[cluster.slug] || 0} LIVE GUIDES
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-[#57d6ff] transition-colors">
                  {cluster.name}
                </h3>
                <p className="text-sm text-[#a6a6ae] leading-relaxed">
                  {cluster.description}
                </p>
              </div>
              <div className="pt-3 border-t border-white/8 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#b9b68a]">
                <span>Enter Silo Hub</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. LATEST TYPOGRAPHIC OPTICAL GUIDES + FEATURED AMAZON GEAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 reveal-on-scroll">
        {featuredGuides.length > 0 ? (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
                  IV // OBSERVING FIELD NOTES &amp; OPTICAL PHYSICS
                </p>
                <h2 className="font-display text-3xl font-bold text-white mt-1">
                  Latest Stargazing &amp; Calculation Guides
                </h2>
              </div>
              <Link
                href="/eyepieces-optics/"
                className="btn-reticle-ghost self-start"
              >
                All Optical Guides →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {featuredGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/${g.cluster}/${g.slug}/`}
                  className="hud-card p-5 flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#969369]">
                      <span>{g.cluster.replace(/-/g, " ")}</span>
                      <span>{g.readTimeMinutes} min</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#57d6ff] transition-colors leading-snug">
                      {g.title}
                    </h3>
                    <p className="text-xs text-[#a6a6ae] leading-relaxed line-clamp-2">
                      {g.metaDescription}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#b9b68a]">
                    Read Field Guide →
                  </span>
                </Link>
              ))}
            </div>
          </>
        ) : null}

        <AmazonGearRow
          items={featuredAmazonGear}
          heading="Top-Rated Backyard Astronomy Kits on Amazon"
          subheading="Three high-value benchmarks spanning visual Dobsonians, live-stacking smart scopes, and all-in-one planetary zoom eyepieces."
        />
      </section>

      {/* 7. E-E-A-T METHODOLOGY + HOME FAQ ACCORDION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 reveal-on-scroll">
        <div className="lg:col-span-5 border border-white/12 bg-[#1c1c1f] p-6 sm:p-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
            V // E-E-A-T METHODOLOGY
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            How We Research Optics &amp; Simulate Views
          </h2>
          <p className="text-sm text-[#b6b6be] leading-relaxed">
            Every recommendation on {SITE_DOMAIN} is anchored in verifiable
            optical physics—not marketing box claims. We cross-check primary
            mirror figure, central obstruction, focal ratio, exit pupil, and
            real-world mount payload tolerances across Celestron, Sky-Watcher,
            ZWO, Explore Scientific, Baader, Svbony, and Meade models.
          </p>
          <ul className="space-y-2 font-mono text-xs text-[#d4d4dc]">
            <li>▸ Zero invented star ratings or fictional model names</li>
            <li>▸ Honest Bortle 1–9 sky brightness expectations</li>
            <li>▸ Verified Amazon US &amp; Spain hardware links</li>
          </ul>
          <div className="pt-2">
            <Link href="/about/" className="btn-reticle">
              Read Full Editorial Policy
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
            COMMON ASTRONOMY QUESTIONS
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white pb-2">
            Telescope &amp; Eyepiece FAQ
          </h2>
          {HOME_FAQS.map((item, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group border border-white/12 bg-[#1b1b1e] p-4 sm:p-5"
            >
              <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-display text-base sm:text-lg font-semibold text-white">
                <span>{item.q}</span>
                <span className="font-mono text-xs text-[#969369] group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 pt-3 border-t border-white/8 text-sm text-[#c4c4cc] leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
