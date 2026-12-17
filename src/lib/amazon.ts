export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonGearItem {
  id: string;
  badge: string;
  brand: string;
  title: string;
  subtitle: string;
  specs: string[];
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Automatic geolocation routing modeled after viniloretro.com:
 * - Spain & Europe -> amazon.es with tag=charlielingan-21
 * - USA, Americas & Rest of World -> amazon.com with tag=charlielingan-20
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string | undefined,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    const q = encodeURIComponent(queryES || queryUS);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  const q = encodeURIComponent(queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonProductUrl(
  item: { queryUS: string; queryES?: string; asinUS?: string; asinES?: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (item.asinES) {
      return `https://www.amazon.es/dp/${item.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return buildAmazonSearchUrl(item.queryUS, item.queryES, "ES");
  }
  if (item.asinUS) {
    return `https://www.amazon.com/dp/${item.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return buildAmazonSearchUrl(item.queryUS, item.queryES, "US");
}

export const CLUSTER_GEAR: Record<string, AmazonGearItem[]> = {
  telescopes: [
    {
      id: "sky-watcher-classic-200p",
      badge: "Best Aperture Per Dollar",
      brand: "Sky-Watcher",
      title: "Sky-Watcher Classic 200P 8-Inch Dobsonian Telescope",
      subtitle:
        "203mm f/5.9 parabolic primary mirror delivering razor-sharp Cassini Division views and resolved globular clusters.",
      specs: [
        "Aperture: 203mm (8 in) | Focal Length: 1200mm (f/5.9)",
        "2-inch Crayford focuser with 1.25-inch adapter & 9x50 finder",
        "Max practical visual power: ~300x–400x under steady seeing",
      ],
      queryUS: "Sky-Watcher Classic 200P 8 inch Dobsonian telescope",
      queryES: "Sky-Watcher Classic 200P telescopio Dobson 8 pulgadas",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "celestron-nexstar-8se",
      badge: "Top Computerized SCT",
      brand: "Celestron",
      title: "Celestron NexStar 8SE Computerized Schmidt-Cassegrain",
      subtitle:
        "Compact 8-inch StarBright XLT optical tube on a single-fork GoTo mount with a 40,000-object celestial database.",
      specs: [
        "Aperture: 203mm | Focal Length: 2032mm (f/10)",
        "SkyAlign 3-object setup tracks planets automatically",
        "Total assembled weight: 24 lbs for easy backyard transport",
      ],
      queryUS: "Celestron NexStar 8SE Computerized Telescope",
      queryES: "Celestron NexStar 8SE telescopio computerizado",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "celestron-starsense-dx-130az",
      badge: "Best App-Guided Starter",
      brand: "Celestron",
      title: "Celestron StarSense Explorer DX 130AZ Reflector",
      subtitle:
        "Smartphone plate-solving dock guides beginners directly to Saturn, Orion Nebula, and M13 without manual star-hopping.",
      specs: [
        "Aperture: 130mm (5.1 in) | Focal Length: 650mm (f/5)",
        "StarSense Sky Recognition technology works offline",
        "Dual-axis slow-motion alt-azimuth mount included",
      ],
      queryUS: "Celestron StarSense Explorer DX 130AZ telescope",
      queryES: "Celestron StarSense Explorer DX 130AZ telescopio",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "smart-goto-astro": [
    {
      id: "zwo-seestar-s50",
      badge: "Editor's Choice Smart Scope",
      brand: "ZWO",
      title: "ZWO Seestar S50 All-in-One Smart APO Telescope",
      subtitle:
        "50mm triplet apochromatic refractor with built-in Sony IMX462 sensor, dual-band nebula filter, and automatic live stacking.",
      specs: [
        "50mm f/5 APO Triplet | 250mm focal length",
        "Automated GoTo, autofocus, dew heater & solar filter",
        "Captures full-color nebulae & galaxies in minutes via app",
      ],
      queryUS: "ZWO Seestar S50 smart telescope",
      queryES: "ZWO Seestar S50 telescopio inteligente",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "sky-watcher-star-adventurer-gti",
      badge: "Top Portable GoTo Mount",
      brand: "Sky-Watcher",
      title: "Sky-Watcher Star Adventurer GTi WiFi Equatorial Mount",
      subtitle:
        "Dual-axis GoTo equatorial tracking mount with illuminated polar scope for wide-field DSLR and 70–80mm ED refractors.",
      specs: [
        "11 lb (5 kg) payload capacity with built-in WiFi & SynScan",
        "ST-4 autoguider port & USB control for ASIAIR / N.I.N.A.",
        "Runs on AA batteries or 12V field lithium power",
      ],
      queryUS: "Sky-Watcher Star Adventurer GTi mount kit",
      queryES: "Sky-Watcher Star Adventurer GTi montura ecuatorial",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "svbony-sv503-80ed",
      badge: "Best Value ED Refractor",
      brand: "Svbony",
      title: "Svbony SV503 80ED f/7 Extra-Low Dispersion Refractor",
      subtitle:
        "S-FPL51 ED doublet glass with dual-speed 2-inch rack-and-pinion focuser for crisp lunar visual views and starter imaging.",
      specs: [
        "Aperture: 80mm | Focal Length: 560mm (f/7)",
        "1:10 dual-speed geared focuser supports heavy cameras",
        "CNC tube rings & Vixen dovetail bar included",
      ],
      queryUS: "Svbony SV503 80ED F7 telescope OTA",
      queryES: "Svbony SV503 80ED telescopio refractor ED",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "eyepieces-optics": [
    {
      id: "celestron-x-cel-lx-9mm",
      badge: "Best Planetary Eyepiece",
      brand: "Celestron",
      title: "Celestron X-Cel LX 9mm 60° Wide-Field Eyepiece",
      subtitle:
        "6-element fully multi-coated optics with 16mm comfortable eye relief and twist-up eyecup for eyeglass wearers.",
      specs: [
        "1.25-inch barrel | 60-degree Apparent Field of View",
        "Parfocal across the entire X-Cel LX focal length lineup",
        "Threaded for standard 1.25-inch moon & nebula filters",
      ],
      queryUS: "Celestron X-Cel LX 9mm eyepiece 1.25 inch",
      queryES: "Celestron X-Cel LX 9mm ocular telescopio",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "baader-hyperion-zoom-iv",
      badge: "Best All-in-One Zoom",
      brand: "Baader",
      title: "Baader Hyperion Universal Zoom Mark IV 8–24mm",
      subtitle:
        "Click-stop precision zoom eyepiece delivering up to 68-degree AFOV at 8mm with both 1.25-inch and 2-inch nosepieces.",
      specs: [
        "Click-stops at 8mm, 12mm, 16mm, 20mm & 24mm",
        "Phantom Coating Group maximizes planetary contrast",
        "Replaces four separate fixed focal length eyepieces",
      ],
      queryUS: "Baader Hyperion Mark IV 8-24mm clickstop zoom eyepiece",
      queryES: "Baader Hyperion Mark IV 8-24mm ocular zoom",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "svbony-redline-68-set",
      badge: "Best Budget Wide-Angle",
      brand: "Svbony",
      title: "Svbony 68° Ultra-Wide Redline 1.25-Inch Eyepiece Set (6/9/15/20mm)",
      subtitle:
        "Generous 68-degree apparent field and long eye relief that dramatically outperform stock Plössl kit eyepieces.",
      specs: [
        "Four focal lengths cover low, medium & planetary powers",
        "17mm eye relief with fold-down rubber eyeguards",
        "Internally blackened aluminum barrels reduce stray glare",
      ],
      queryUS: "Svbony 68 degree ultra wide eyepiece set 6mm 9mm 15mm 20mm",
      queryES: "Svbony ocular gran angular 68 grados 1.25 pulgadas",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "filters-accessories": [
    {
      id: "celestron-uhc-lpr-filter",
      badge: "Best Visual Nebula Filter",
      brand: "Celestron",
      title: "Celestron 1.25-Inch UHC/LPR Light Pollution Filter",
      subtitle:
        "Blocks sodium and mercury-vapor urban skyglow while passing O-III and H-beta emission lines for brighter M42 and M57 views.",
      specs: [
        "Standard 1.25-inch M28.5 filter cell thread",
        "Enhances contrast on emission & planetary nebulae",
        "Hard multi-layer dielectric coating resists moisture",
      ],
      queryUS: "Celestron UHC LPR 1.25 inch telescope filter",
      queryES: "Celestron filtro UHC LPR 1.25 pulgadas contaminacion luminica",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "telrad-reflex-sight",
      badge: "Best Star-Hopping Finder",
      brand: "Telrad",
      title: "Telrad Illuminated 1x Reflex Sight Finder with Mounting Base",
      subtitle:
        "Projects calibrated 0.5°, 2°, and 4° red concentric bullseye rings directly onto the night sky for effortless star-hopping.",
      specs: [
        "Zero-magnification true-orientation sky overlay",
        "Dimmable red LED preserves scotopic dark adaptation",
        "Mounts cleanly on Dobsonians, SCTs & large refractors",
      ],
      queryUS: "Telrad finder sight with base telescope",
      queryES: "buscador Telrad telescopio punto rojo",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "celestron-powertank-lithium-lt",
      badge: "Best GoTo Field Power",
      brand: "Celestron",
      title: "Celestron PowerTank Lithium LT 12V Telescope Battery",
      subtitle:
        "Lightweight LiFePO4 battery pack delivering up to 8 hours of stable 12V DC output for NexStar SE, Evolution, and Sky-Watcher GoTo mounts.",
      specs: [
        "73.3 Wh LiFePO4 chemistry (up to 2,000 charge cycles)",
        "Includes 12V DC telescope power cord & USB fast-charge port",
        "Straps directly to tripod leg to prevent cord wrap",
      ],
      queryUS: "Celestron PowerTank Lithium LT telescope battery",
      queryES: "Celestron PowerTank Lithium LT bateria telescopio",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "planetary-viewing": [
    {
      id: "celestron-nexyz-adapter",
      badge: "Best Phone Adapter",
      brand: "Celestron",
      title: "Celestron NexYZ 3-Axis Universal Smartphone Adapter",
      subtitle:
        "Precision X, Y, and Z-axis rack-and-pinion knobs align iPhone and Android camera lenses squarely over the eyepiece exit pupil in seconds.",
      specs: [
        "Fits 35mm to 60mm eyepiece diameters (1.25\" & 2\")",
        "Spring-loaded phone clamp fits large phones with cases",
        "Ideal for crisp lunar craters, Saturn & Jupiter snaps",
      ],
      queryUS: "Celestron NexYZ 3-Axis Universal Smartphone Adapter",
      queryES: "Celestron NexYZ adaptador movil telescopio 3 ejes",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "zwo-asi662mc-camera",
      badge: "Top Planetary USB Camera",
      brand: "ZWO",
      title: "ZWO ASI662MC Planetary Color CMOS Astronomy Camera",
      subtitle:
        "Sony STARVIS 2 IMX662 sensor with zero amp glow and ultra-low read noise for lucky imaging Jupiter, Saturn, and lunar mosaics.",
      specs: [
        "2.9 micron pixels | 1920x1080 up to 107.6 FPS over USB 3.0",
        "High near-IR sensitivity cuts through turbulent seeing",
        "Works with FireCapture, SharpCap & AutoStakkert",
      ],
      queryUS: "ZWO ASI662MC color planetary astronomy camera",
      queryES: "ZWO ASI662MC camara astronomica planetaria",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "celestron-variable-polarizing-moon-filter",
      badge: "Best Lunar Contrast Tool",
      brand: "Celestron",
      title: "Celestron 1.25-Inch Variable Polarizing Moon Filter",
      subtitle:
        "Rotate the dual-ring polarizer to dial light transmission seamlessly from 1% to 40%, eliminating full-moon glare across any aperture.",
      specs: [
        "Continuously adjustable 1%–40% neutral light transmission",
        "Preserves natural neutral-gray lunar crater coloration",
        "Essential for 6-inch to 12-inch Dobsonians & SCTs",
      ],
      queryUS: "Celestron 1.25 inch variable polarizing moon filter",
      queryES: "Celestron filtro lunar polarizador variable 1.25",
      ctaLabel: "Check Price on Amazon",
    },
  ],
  "deep-sky-planning": [
    {
      id: "celestron-skymaster-15x70",
      badge: "Best Stargazing Binoculars",
      brand: "Celestron",
      title: "Celestron SkyMaster 15x70 Giant Astronomy Binoculars",
      subtitle:
        "Large 70mm multi-coated objective lenses with BaK-4 prisms reveal Andromeda, Pleiades, Lagoon Nebula, and Jupiter's moons across a 4.4° field.",
      specs: [
        "15x magnification | 70mm objectives | 4.7mm exit pupil",
        "Includes tripod adapter for rock-steady zenith views",
        "High-contrast BaK-4 Porro prisms under 3 lbs",
      ],
      queryUS: "Celestron SkyMaster 15x70 astronomy binoculars",
      queryES: "Celestron SkyMaster 15x70 prismaticos astronomia",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "nikon-action-extreme-10x50",
      badge: "Best Handheld Wide-Field",
      brand: "Nikon",
      title: "Nikon Action Extreme 10x50 ATB Waterproof Binoculars",
      subtitle:
        "Rock-steady handheld 10x magnification with a generous 6.5° field of view and 17.2mm eye relief for Milky Way star-hopping.",
      specs: [
        "10x50 optics | 5.0mm exit pupil | 6.5-degree True FOV",
        "Nitrogen-purged waterproof & fogproof rugged chassis",
        "Turn-and-slide eyecups ideal for eyeglass wearers",
      ],
      queryUS: "Nikon Action Extreme 10x50 binoculars",
      queryES: "Nikon Action Extreme 10x50 prismaticos",
      ctaLabel: "Check Price on Amazon",
    },
    {
      id: "celestron-night-vision-flashlight",
      badge: "Dark Adaptation Essential",
      brand: "Celestron",
      title: "Celestron Night Vision Red LED Astronomy Flashlight",
      subtitle:
        "Adjustable brightness dual-red LED lamp illuminates star charts and eyepiece trays without resetting your 30-minute scotopic night vision.",
      specs: [
        "Smooth thumbwheel rheostat brightness dimmer",
        "Square anti-roll body with lanyard for dark fields",
        "True deep-red spectrum preserves faint DSO sensitivity",
      ],
      queryUS: "Celestron Night Vision red LED astronomy flashlight",
      queryES: "Celestron linterna luz roja astronomia vision nocturna",
      ctaLabel: "Check Price on Amazon",
    },
  ],
};
