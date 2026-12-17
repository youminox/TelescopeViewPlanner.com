#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for TelescopeViewPlanner.com
 *
 * STRICT GUARDRAILS:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: Strictly blocks any API call once 20 total images exist.
 * 3. Calls Supabase Edge Function `telescopeviewplanner-images`
 *    (OpenAI model: "gpt-image-2.5-flare", quality: "low", output_format: "webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes).
 * 5. Enforces zero visual similarity across all 20 photos via data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug best-telescopes-for-beginners
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/telescopeviewplanner-images";
const TOKEN = "tvp-img-2026";
const MAX_IMAGES_CAP = 20;
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level perspective showing the full astronomy setup angled toward the twilight horizon",
  "50mm crisp shallow depth-of-field close-up highlighting optical tube rings, focuser knobs, and coated glass",
  "low-angle heroic three-quarter field shot looking upward along the optical tube toward deep dusk sky",
  "overhead flat-lay editorial workbench angle neatly displaying anodized aluminum eyepieces and optical filters",
  "40mm candid backyard stargazing perspective beside an observing chair and red-lit star chart table",
  "diagonal macro optical detail focusing on multi-coated lens reflections, brass compression rings, and barrels",
  "wide environmental 28mm shot placing the telescope tripod firmly on a quiet mountain overlook deck",
  "symmetrical front-three-quarter studio-natural twilight portrait emphasizing primary aperture and mount head",
];

const LIGHTINGS = [
  "deep blue-hour astronomical twilight fading to indigo with crisp natural rim light on matte metal",
  "warm golden-hour late sunset side light catching anodized barrels and dark carbon tripod legs",
  "soft diffused dusk glow with subtle warm red-amber stargazing lantern accent light on the accessory tray",
  "cool silver moonlight illuminating dew-free coated glass and brushed aluminum equatorial counterweights",
  "crisp overcast pre-evening field daylight revealing clean optical detail with zero harsh glare",
  "ambient mountain-ridge twilight transitioning to starry deep slate sky with balanced highlights",
];

const SETTINGS = [
  "wooden backyard stargazing deck overlooking quiet American suburban pines at dusk",
  "high-desert Southwest rocky plateau under crisp transparent twilight skies",
  "grassy dark-sky state park clearing beside a folded camp chair and padded equipment case",
  "quiet coastal cliffside overlook above distant ocean haze during blue hour",
  "clean home observatory workbench table covered in dark anti-slip matte rubber matting",
  "mountain ridge camping turnout beside an SUV tailgate with organized astronomy cases",
  "peaceful rural farmhouse patio facing open southern horizon at astronomical twilight",
  "elevated apartment balcony rail setup overlooking soft distant city lights at dusk",
];

const PALETTES = [
  "matte obsidian charcoal, metallic orange-gold dovetail accents, deep cobalt twilight, subtle cyan lens coating",
  "gloss white optical tube, anodized black tripod steel, warm amber sunset edge light, pine shadow green",
  "brushed graphite aluminum, olive-khaki field case accents, deep navy sky, soft crimson red-light glow",
  "satin midnight blue housing, emerald-violet anti-reflective glass sheen, slate stone ground, warm sand",
  "matte black carbon fiber, silver machined focuser knurling, dusty indigo sky, soft ivory starlight",
  "dark anodized gunmetal, subtle copper optical accents, twilight plum horizon, cool steel gray",
];

const ACTIONS = [
  "precisely balanced on a sturdy tripod aimed 45 degrees upward ready for planetary viewing",
  "assembled cleanly beside an open foam-lined eyepiece case with 1.25-inch and 2-inch optics ready",
  "aligned on a level observing pad with a smartphone mount positioned squarely over the eyepiece",
  "arranged neatly on a field table demonstrating optical accessories, filters, and collimation gear",
  "cooling evenly in evening air with finder scope aligned and lithium battery strapped to the tripod leg",
  "framed with crisp optical reflections across multi-coated glass lenses and precision focus dials",
];

let usedCache = null;
let usedSigSet = null;

export function loadUsedPrompts() {
  if (usedCache) return usedCache;
  if (!fs.existsSync(USED_PROMPTS_PATH)) {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    usedCache = Array.isArray(raw) ? raw : [];
    usedSigSet = new Set(usedCache.map((u) => u.signature));
    return usedCache;
  } catch {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
}

export function saveUsedPrompts() {
  if (!usedCache) return;
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedCache, null, 2) + "\n", "utf8");
}

function countGeneratedImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function pickUniqueCombo(item) {
  loadUsedPrompts();
  for (let offset = 0; offset < 500; offset++) {
    const idx = item.id * 7 + offset * 13;
    const ca = idx % CAMERA_ANGLES.length;
    const li = (idx + 2) % LIGHTINGS.length;
    const se = (idx + 5) % SETTINGS.length;
    const pa = (idx + 1) % PALETTES.length;
    const ac = (idx + 3) % ACTIONS.length;
    const signature = `${ca}|${li}|${se}|${pa}|${ac}`;
    if (!usedSigSet.has(signature)) {
      return {
        cameraAngle: CAMERA_ANGLES[ca],
        lighting: LIGHTINGS[li],
        setting: SETTINGS[se],
        palette: PALETTES[pa],
        action: ACTIONS[ac],
        signature,
      };
    }
  }
  throw new Error(`Could not find unique visual combo for ${item.slug}`);
}

async function compressUnder100KB(rawBuffer, outPath) {
  const widths = [960, 840, 760];
  const qualities = [76, 68, 60, 52, 44, 36];

  for (const w of widths) {
    const h = Math.round((w * 2) / 3);
    for (const q of qualities) {
      const buf = await sharp(rawBuffer)
        .resize(w, h, { fit: "cover", position: "centre" })
        .webp({ quality: q, effort: 5 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        return { bytes: buf.length, width: w, height: h, quality: q };
      }
    }
  }
  const fallback = await sharp(rawBuffer)
    .resize(720, 480, { fit: "cover" })
    .webp({ quality: 28, effort: 6 })
    .toBuffer();
  if (fallback.length >= MAX_BYTES) {
    throw new Error(`Compressed image still >= 100 KB (${fallback.length} bytes)`);
  }
  fs.writeFileSync(outPath, fallback);
  return { bytes: fallback.length, width: 720, height: 480, quality: 28 };
}

export async function generateImageForItem(item) {
  // HARD GUARD 1: Transactional + requiresImage only
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image API called for non-eligible item ${item.slug} (type=${item.type}, requiresImage=${item.requiresImage})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  loadUsedPrompts();

  // Resumable skip if already generated and valid < 100 KB
  if (fs.existsSync(outPath)) {
    const existingBytes = fs.statSync(outPath).size;
    if (existingBytes > 4096 && existingBytes < MAX_BYTES) {
      const alreadyLogged = usedCache.some((u) => u.slug === item.slug);
      if (alreadyLogged) {
        return {
          imagePath: `/images/articles/${item.slug}.webp`,
          bytes: existingBytes,
          skipped: true,
        };
      }
    }
  }

  // HARD GUARD 2: Strict 20-image project cap
  const diskCount = countGeneratedImagesOnDisk();
  if (diskCount >= MAX_IMAGES_CAP || usedCache.length >= MAX_IMAGES_CAP) {
    throw new Error(
      `HARD CAP REACHED: Refusing 21st image call (disk=${diskCount}, logged=${usedCache.length}, cap=${MAX_IMAGES_CAP}).`
    );
  }

  const combo = pickUniqueCombo(item);
  const subject = item.uniqueVisualBrief || item.title;
  const prompt = `${subject}, ${combo.action}, in a ${combo.setting}. Camera: ${combo.cameraAngle}. Lighting: ${combo.lighting}. Palette: ${combo.palette}`;

  let lastErr = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-tvp-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.b64_json) {
        throw new Error(
          `Image API error (HTTP ${res.status}): ${data.error || "no b64_json"}`
        );
      }

      const rawBuf = Buffer.from(data.b64_json, "base64");
      const meta = await compressUnder100KB(rawBuf, outPath);

      usedSigSet.add(combo.signature);
      usedCache.push({
        id: item.id,
        slug: item.slug,
        subject,
        action: combo.action,
        setting: combo.setting,
        lighting: combo.lighting,
        palette: combo.palette,
        cameraAngle: combo.cameraAngle,
        signature: combo.signature,
        bytes: meta.bytes,
        width: meta.width,
        height: meta.height,
        quality: meta.quality,
        model: "gpt-image-2.5-flare",
        createdAt: new Date().toISOString(),
      });
      saveUsedPrompts();

      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: meta.bytes,
        skipped: false,
      };
    } catch (err) {
      lastErr = err;
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastErr;
}

// CLI execution entrypoint
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  if (!fs.existsSync(PLAN_PATH)) {
    console.error("Missing data/seo-plan.json");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const slugIdx = args.indexOf("--slug");
  const allFlag = args.includes("--all-required");

  let targets = [];
  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const found = plan.find((p) => p.slug === slug);
    if (!found) {
      console.error(`Slug not found in plan: ${slug}`);
      process.exit(1);
    }
    targets = [found];
  } else if (allFlag) {
    targets = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
    if (targets.length !== MAX_IMAGES_CAP) {
      console.error(`Expected exactly ${MAX_IMAGES_CAP} requiresImage items, found ${targets.length}`);
      process.exit(1);
    }
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(1);
  }

  for (const item of targets) {
    const res = await generateImageForItem(item);
    console.log(
      `${res.skipped ? "[SKIP]" : "[GEN] "} ${item.slug}.webp -> ${(res.bytes / 1024).toFixed(1)} KB`
    );
  }
  console.log(
    `IMAGE PIPELINE COMPLETE: ${countGeneratedImagesOnDisk()} / ${MAX_IMAGES_CAP} WebP images on disk.`
  );
}
