export interface TelescopePreset {
  id: string;
  name: string;
  brand: string;
  design: "Dobsonian" | "SCT" | "Maksutov" | "ED Refractor" | "Achromat" | "Newtonian";
  apertureMm: number;
  focalLengthMm: number;
  obstructionRatio: number; // 0 for refractors, ~0.25-0.36 for reflectors/SCT/Mak
  chromaticFactor: number; // 0 for reflectors/APO, 0.25 ED, 0.75 fast achromat
  defaultEyepieceMm: number;
  priceTier: string;
  queryUS: string;
  queryES: string;
  reviewSlug: string;
  reviewCluster: string;
}

export interface EyepiecePreset {
  id: string;
  label: string;
  focalMm: number;
  afovDeg: number;
  brandModel: string;
  queryUS: string;
  queryES: string;
}

export interface CelestialTarget {
  id: string;
  indexLabel: string;
  name: string;
  catalog: string;
  category: "Planet" | "Lunar" | "Nebula" | "Galaxy";
  angularArcsec: number; // Apparent angular diameter in arcseconds (or width for M42/M31)
  ringArcsec?: number; // Saturn outer rings
  magnitude: number;
  minApertureMm: number;
  optimalMagRange: [number, number];
  accentColor: string;
  shortNote: string;
  guideSlug: string;
  guideCluster: string;
}

export const TELESCOPE_PRESETS: TelescopePreset[] = [
  {
    id: "sky-watcher-200p",
    name: "Sky-Watcher Classic 200P (8\" Dob)",
    brand: "Sky-Watcher",
    design: "Dobsonian",
    apertureMm: 203,
    focalLengthMm: 1200,
    obstructionRatio: 0.24,
    chromaticFactor: 0,
    defaultEyepieceMm: 10,
    priceTier: "$$",
    queryUS: "Sky-Watcher Classic 200P 8 inch Dobsonian telescope",
    queryES: "Sky-Watcher Classic 200P telescopio Dobson 8 pulgadas",
    reviewSlug: "sky-watcher-classic-200p-8-inch-dobsonian-review",
    reviewCluster: "telescopes",
  },
  {
    id: "celestron-nexstar-8se",
    name: "Celestron NexStar 8SE (8\" SCT)",
    brand: "Celestron",
    design: "SCT",
    apertureMm: 203,
    focalLengthMm: 2032,
    obstructionRatio: 0.34,
    chromaticFactor: 0,
    defaultEyepieceMm: 15,
    priceTier: "$$$",
    queryUS: "Celestron NexStar 8SE Computerized Telescope",
    queryES: "Celestron NexStar 8SE telescopio computerizado",
    reviewSlug: "celestron-nexstar-8se-review",
    reviewCluster: "telescopes",
  },
  {
    id: "celestron-starsense-dx130",
    name: "Celestron StarSense DX 130AZ (5.1\")",
    brand: "Celestron",
    design: "Newtonian",
    apertureMm: 130,
    focalLengthMm: 650,
    obstructionRatio: 0.28,
    chromaticFactor: 0,
    defaultEyepieceMm: 9,
    priceTier: "$$",
    queryUS: "Celestron StarSense Explorer DX 130AZ telescope",
    queryES: "Celestron StarSense Explorer DX 130AZ telescopio",
    reviewSlug: "celestron-starsense-explorer-dx-130az-review",
    reviewCluster: "telescopes",
  },
  {
    id: "sky-watcher-skymax-127",
    name: "Sky-Watcher Skymax 127 (5\" Mak)",
    brand: "Sky-Watcher",
    design: "Maksutov",
    apertureMm: 127,
    focalLengthMm: 1500,
    obstructionRatio: 0.31,
    chromaticFactor: 0,
    defaultEyepieceMm: 12,
    priceTier: "$$",
    queryUS: "Sky-Watcher Skymax 127 Maksutov-Cassegrain telescope",
    queryES: "Sky-Watcher Skymax 127 telescopio Maksutov",
    reviewSlug: "sky-watcher-skymax-127-review",
    reviewCluster: "telescopes",
  },
  {
    id: "svbony-sv503-80ed",
    name: "Svbony SV503 80ED (80mm f/7 APO)",
    brand: "Svbony",
    design: "ED Refractor",
    apertureMm: 80,
    focalLengthMm: 560,
    obstructionRatio: 0,
    chromaticFactor: 0.12,
    defaultEyepieceMm: 6,
    priceTier: "$$",
    queryUS: "Svbony SV503 80ED F7 ED refractor telescope",
    queryES: "Svbony SV503 80ED telescopio refractor",
    reviewSlug: "svbony-sv503-80ed-refractor-review",
    reviewCluster: "smart-goto-astro",
  },
  {
    id: "celestron-astromaster-70az",
    name: "Celestron AstroMaster 70AZ (70mm)",
    brand: "Celestron",
    design: "Achromat",
    apertureMm: 70,
    focalLengthMm: 900,
    obstructionRatio: 0,
    chromaticFactor: 0.45,
    defaultEyepieceMm: 10,
    priceTier: "$",
    queryUS: "Celestron AstroMaster 70AZ refractor telescope",
    queryES: "Celestron AstroMaster 70AZ telescopio refractor",
    reviewSlug: "celestron-astromaster-70az-review",
    reviewCluster: "telescopes",
  },
];

export const EYEPIECE_PRESETS: EyepiecePreset[] = [
  {
    id: "svbony-redline-6mm",
    label: "6mm · 68° (Planetary High Power)",
    focalMm: 6,
    afovDeg: 68,
    brandModel: "Svbony Redline 6mm 68° Ultra-Wide",
    queryUS: "Svbony 6mm 68 degree redline eyepiece 1.25",
    queryES: "Svbony 6mm 68 grados ocular telescopio",
  },
  {
    id: "celestron-xcel-9mm",
    label: "9mm · 60° (Planetary Sweet Spot)",
    focalMm: 9,
    afovDeg: 60,
    brandModel: "Celestron X-Cel LX 9mm 60°",
    queryUS: "Celestron X-Cel LX 9mm 1.25 eyepiece",
    queryES: "Celestron X-Cel LX 9mm ocular",
  },
  {
    id: "es-82-14mm",
    label: "14mm · 82° (Deep-Sky Medium Power)",
    focalMm: 14,
    afovDeg: 82,
    brandModel: "Explore Scientific 82° 14mm Waterproof",
    queryUS: "Explore Scientific 82 degree 14mm eyepiece",
    queryES: "Explore Scientific 82 grados 14mm ocular",
  },
  {
    id: "celestron-xcel-25mm",
    label: "25mm · 60° (Wide-Field Finder)",
    focalMm: 25,
    afovDeg: 60,
    brandModel: "Celestron X-Cel LX 25mm 60°",
    queryUS: "Celestron X-Cel LX 25mm eyepiece",
    queryES: "Celestron X-Cel LX 25mm ocular",
  },
  {
    id: "celestron-omni-32mm",
    label: "32mm · 52° (Max 1.25\" True FOV)",
    focalMm: 32,
    afovDeg: 52,
    brandModel: "Celestron Omni 32mm Plossl",
    queryUS: "Celestron Omni 32mm Plossl eyepiece",
    queryES: "Celestron Omni 32mm Plossl ocular",
  },
];

export const CELESTIAL_TARGETS: CelestialTarget[] = [
  {
    id: "saturn",
    indexLabel: "01",
    name: "Saturn & Cassini Division",
    catalog: "SOL-VI",
    category: "Planet",
    angularArcsec: 18,
    ringArcsec: 42,
    magnitude: 0.4,
    minApertureMm: 70,
    optimalMagRange: [120, 240],
    accentColor: "#d9c28a",
    shortNote:
      "Rings separate cleanly above 60x; Cassini Division and Titan pop at 150x–220x in 5-inch to 8-inch scopes.",
    guideSlug: "how-to-see-saturns-rings-and-cassini-division",
    guideCluster: "planetary-viewing",
  },
  {
    id: "jupiter",
    indexLabel: "02",
    name: "Jupiter & Galilean Moons",
    catalog: "SOL-V",
    category: "Planet",
    angularArcsec: 44,
    magnitude: -2.7,
    minApertureMm: 60,
    optimalMagRange: [110, 220],
    accentColor: "#e2b27e",
    shortNote:
      "Two dark equatorial belts appear at 50x; Great Red Spot and moon shadow transits resolve sharply at 140x–200x.",
    guideSlug: "observing-jupiters-cloud-belts-and-great-red-spot",
    guideCluster: "planetary-viewing",
  },
  {
    id: "mars",
    indexLabel: "03",
    name: "Mars at Opposition",
    catalog: "SOL-IV",
    category: "Planet",
    angularArcsec: 19,
    magnitude: -1.8,
    minApertureMm: 102,
    optimalMagRange: [160, 280],
    accentColor: "#d8734d",
    shortNote:
      "Demands high power (180x+) and steady seeing near opposition to resolve polar ice caps and dark Syrtis Major.",
    guideSlug: "observing-mars-at-opposition-polar-caps-guide",
    guideCluster: "planetary-viewing",
  },
  {
    id: "moon",
    indexLabel: "04",
    name: "Lunar Crater Copernicus",
    catalog: "LUNA · 93 KM",
    category: "Lunar",
    angularArcsec: 1860, // Full moon ~31 arcmin (1860 arcsec); Copernicus crater is ~50 arcsec
    magnitude: -12.6,
    minApertureMm: 50,
    optimalMagRange: [60, 200],
    accentColor: "#d4d8df",
    shortNote:
      "Terraced crater rims and central mountain peaks throw dramatic razor shadows along the lunar terminator.",
    guideSlug: "moon-observing-guide-terminator-and-top-craters",
    guideCluster: "planetary-viewing",
  },
  {
    id: "orion-nebula",
    indexLabel: "05",
    name: "Orion Nebula (M42)",
    catalog: "NGC 1976",
    category: "Nebula",
    angularArcsec: 3900, // 65 arcminutes
    magnitude: 4.0,
    minApertureMm: 70,
    optimalMagRange: [35, 110],
    accentColor: "#78c2be",
    shortNote:
      "Low-to-medium power with a 2mm–4mm exit pupil preserves sweeping nebular wings; 8-inch scopes reveal greenish hues.",
    guideSlug: "observing-orion-nebula-m42-eyepiece-filter-guide",
    guideCluster: "deep-sky-planning",
  },
  {
    id: "andromeda",
    indexLabel: "06",
    name: "Andromeda Galaxy (M31)",
    catalog: "NGC 224",
    category: "Galaxy",
    angularArcsec: 6400, // Bright visible inner ~105 arcmin (full 190')
    magnitude: 3.4,
    minApertureMm: 70,
    optimalMagRange: [25, 65],
    accentColor: "#b8c7e8",
    shortNote:
      "Spans over six full moons across the sky—wide-field low magnification (25mm–32mm) beats high power every time.",
    guideSlug: "observing-andromeda-galaxy-m31-low-power-guide",
    guideCluster: "deep-sky-planning",
  },
];

export interface OpticalMetrics {
  focalRatio: number;
  effectiveFocalLengthMm: number;
  magnification: number;
  maxUsefulMag: number;
  tfovDeg: number;
  tfovArcmin: number;
  exitPupilMm: number;
  dawesLimitArcsec: number;
  limitingMag: number;
  lightGatheringVsEye: number;
  isOverMagnified: boolean;
  isExitPupilTooLarge: boolean;
  statusLabel: string;
}

export function calculateOpticalMetrics(params: {
  apertureMm: number;
  focalLengthMm: number;
  eyepieceMm: number;
  afovDeg: number;
  barlow: number;
  bortle: number;
}): OpticalMetrics {
  const apertureMm = Math.max(40, params.apertureMm);
  const focalLengthMm = Math.max(200, params.focalLengthMm);
  const eyepieceMm = Math.max(2.5, params.eyepieceMm);
  const afovDeg = Math.max(40, params.afovDeg);
  const barlow = Math.max(1, params.barlow);

  const effectiveFocalLengthMm = focalLengthMm * barlow;
  const focalRatio = focalLengthMm / apertureMm;
  const magnification = effectiveFocalLengthMm / eyepieceMm;
  const maxUsefulMag = Math.round(apertureMm * 2); // ~50x per inch rule
  const tfovDeg = afovDeg / magnification;
  const tfovArcmin = tfovDeg * 60;
  const exitPupilMm = apertureMm / magnification;
  const dawesLimitArcsec = 116 / apertureMm;

  // Base visual limiting magnitude adjusted by Bortle sky class (1 = pristine, 9 = inner city)
  const darkSkyLimit = 2.7 + 5 * Math.log10(apertureMm);
  const bortlePenalty = (params.bortle - 1) * 0.42;
  const limitingMag = Math.max(6.5, darkSkyLimit - bortlePenalty);
  const lightGatheringVsEye = Math.round((apertureMm / 7) ** 2);

  const isOverMagnified = magnification > maxUsefulMag;
  const isExitPupilTooLarge = exitPupilMm > 7.0;

  let statusLabel = "OPTIMAL OPTICAL BALANCE";
  if (isOverMagnified) {
    statusLabel = "OVER-MAGNIFIED — EMPTY POWER";
  } else if (isExitPupilTooLarge) {
    statusLabel = "EXIT PUPIL > 7MM — LIGHT LOSS";
  } else if (exitPupilMm < 0.7) {
    statusLabel = "DIFFRACTION LIMIT — STEADY SKY ONLY";
  }

  return {
    focalRatio,
    effectiveFocalLengthMm,
    magnification,
    maxUsefulMag,
    tfovDeg,
    tfovArcmin,
    exitPupilMm,
    dawesLimitArcsec,
    limitingMag,
    lightGatheringVsEye,
    isOverMagnified,
    isExitPupilTooLarge,
    statusLabel,
  };
}
