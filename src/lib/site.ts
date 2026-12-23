export const SITE_DOMAIN = "TelescopeViewPlanner.com";
export const SITE_NAME = "TelescopeViewPlanner";
export const SITE_URL = "https://telescopeviewplanner.com";
export const SITE_TAGLINE =
  "Interactive Telescope Magnification Calculator, Eyepiece Field of View Simulator & Verified Astronomy Gear Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const OWNER_NAME = "CARLOS EDEN LINGAN BORJA";
export const OWNER_LOCATION = "Lima, Peru";
export const OWNER_EMAIL = "info@charlielingan.com";

export const LAUNCH_DATE = "2026-12-17";
export const PAGE_SIZE = 24;

export interface ClusterMeta {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  day1Target: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    slug: "telescopes",
    code: "01",
    name: "Telescope Reviews & Optical Buyer Guides",
    shortName: "Telescopes",
    tagline: "Dobsonian, SCT, Maksutov & APO refractor reviews by aperture and budget",
    description:
      "Compare real Celestron, Sky-Watcher, Svbony, Explore Scientific, and Meade telescopes side by side. Explore honest optical expectations by aperture from 70mm refractors to 12-inch Dobsonians.",
    transactionalTarget: 36,
    informationalTarget: 12,
    day1Target: 10,
    imageTarget: 6,
  },
  {
    slug: "smart-goto-astro",
    code: "02",
    name: "Smart Telescopes, GoTo Mounts & Astrophotography",
    shortName: "Smart & GoTo",
    tagline: "ZWO Seestar, DWARF 3, Vaonis, star trackers & equatorial tracking mounts",
    description:
      "Evaluate smart live-stacking telescopes, motorized GoTo mounts, and beginner astrophotography rigs alongside technical guides on polar alignment, plate solving, backfocus, and EAA.",
    transactionalTarget: 28,
    informationalTarget: 18,
    day1Target: 9,
    imageTarget: 4,
  },
  {
    slug: "eyepieces-optics",
    code: "03",
    name: "Eyepieces, Barlows & Optical Magnification Math",
    shortName: "Eyepieces & Optics",
    tagline: "Magnification limits, TFOV, exit pupil math & wide-angle eyepiece upgrades",
    description:
      "Dial in your eyepiece kit with real-world tests of Celestron X-Cel LX, Baader Hyperion Zoom, Svbony Redline, Explore Scientific 82-degree, and Tele Vue optics paired with exact optical formulas.",
    transactionalTarget: 22,
    informationalTarget: 20,
    day1Target: 8,
    imageTarget: 3,
  },
  {
    slug: "filters-accessories",
    code: "04",
    name: "Filters, Collimation, Finders & Dew/Power Gear",
    shortName: "Filters & Gear",
    tagline: "UHC/O-III nebula filters, safe solar films, Telrad finders & lithium power",
    description:
      "Upgrade observing contrast and field reliability with tested moon filters, narrowband dual-band filters, Cheshire and laser collimators, dew heaters, and GoTo lithium power stations.",
    transactionalTarget: 22,
    informationalTarget: 18,
    day1Target: 8,
    imageTarget: 3,
  },
  {
    slug: "planetary-viewing",
    code: "05",
    name: "Planets, Moon, Solar & Planetary Cameras",
    shortName: "Planetary & Cameras",
    tagline: "Saturn, Jupiter, Mars & lunar crater guides plus phone & USB CMOS cameras",
    description:
      "Plan high-magnification sessions for Saturn's Cassini Division, Jupiter's Great Red Spot, Mars oppositions, and lunar terminators using 3-axis phone adapters and ZWO/Svbony planetary cameras.",
    transactionalTarget: 14,
    informationalTarget: 18,
    day1Target: 7,
    imageTarget: 2,
  },
  {
    slug: "deep-sky-planning",
    code: "06",
    name: "Deep-Sky Objects, Constellations & Astronomy Binoculars",
    shortName: "Deep-Sky & Skies",
    tagline: "Messier targets, Bortle dark-sky classes, seasonal plans & 15x70/20x80 binoculars",
    description:
      "Navigate the Messier and Caldwell catalogs across winter, spring, summer, and autumn US skies, master Bortle light-pollution planning, and pick wide-field stargazing binoculars.",
    transactionalTarget: 8,
    informationalTarget: 24,
    day1Target: 6,
    imageTarget: 2,
  },
];

export const CLUSTER_MAP: Record<string, ClusterMeta> = Object.fromEntries(
  CLUSTERS.map((c) => [c.slug, c])
);

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (clean === "/") return `${SITE_URL}/`;
  return clean.endsWith("/") ? `${SITE_URL}${clean}` : `${SITE_URL}${clean}/`;
}
