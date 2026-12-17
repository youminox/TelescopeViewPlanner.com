#!/usr/bin/env node
/**
 * Comprehensive Quality, Word-Count, Image-Cap, Vault & SEO Auditor for TelescopeViewPlanner.com
 *
 * Usage:
 *   node scripts/audit-final.mjs --sync-status   # Validates every JSON on disk & marks valid ones completed in data/seo-plan.json
 *   node scripts/audit-final.mjs --strict        # Full Stage-3 final assertion (requires 240/240 completed & 20/20 images < 100 KB)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");

const BANNED_CLICHES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "whether you are a seasoned pro or a beginner",
  "in conclusion,",
  "in conclusion.",
];

function countWordsInArticle(art) {
  const parts = [
    art.directAnswer || "",
    ...(art.keyTakeaways || []),
    ...(art.sections || []).flatMap((s) => [
      s.heading || "",
      ...(s.paragraphs || []),
      ...(s.bullets || []),
    ]),
    ...(art.comparisonTable?.headers || []),
    ...(art.comparisonTable?.rows || []).flat(),
    ...(art.products || []).flatMap((p) => [
      p.name || "",
      p.bestFor || "",
      p.summary || "",
      ...(p.pros || []),
      ...(p.cons || []),
    ]),
    ...(art.contextualGear || []).flatMap((g) => [
      g.name || "",
      g.reason || "",
      ...(g.specs || []),
    ]),
    art.buyersGuide?.heading || "",
    ...(art.buyersGuide?.paragraphs || []),
    ...(art.faqs || []).flatMap((f) => [f.question || "", f.answer || ""]),
  ];
  const text = parts.join(" ").replace(/\s+/g, " ").trim();
  if (!text) return 0;
  return text.split(" ").length;
}

const args = process.argv.slice(2);
const strictMode = args.includes("--strict");
const syncStatus = args.includes("--sync-status");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const failures = [];
let validCount = 0;
let txValid = 0;
let infValid = 0;
let imgValid = 0;
let minTxWords = Infinity;
let minInfWords = Infinity;
let maxTxWords = 0;
let maxInfWords = 0;

for (const item of plan) {
  const filePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(filePath)) {
    if (strictMode) failures.push(`MISSING FILE: ${item.slug}.json`);
    continue;
  }

  let art;
  try {
    art = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (e) {
    failures.push(`INVALID JSON: ${item.slug}.json (${e.message})`);
    continue;
  }

  const itemErrors = [];
  const words = countWordsInArticle(art);

  // Sync calculated wordCount & readTimeMinutes cleanly
  art.wordCount = words;
  art.readTimeMinutes = Math.max(4, Math.round(words / 215));

  if (art.type === "transactional") {
    if (words < 1100) {
      itemErrors.push(`wordCount ${words} < 1100 strict minimum`);
    }
    if (!Array.isArray(art.products) || art.products.length < 3) {
      itemErrors.push(`transactional missing >= 3 real products`);
    }
    if (!art.buyersGuide || !art.buyersGuide.paragraphs?.length) {
      itemErrors.push(`transactional missing buyersGuide`);
    }
  } else {
    if (words < 850) {
      itemErrors.push(`wordCount ${words} < 850 strict minimum`);
    }
    if (art.requiresImage || art.imagePath) {
      itemErrors.push(`informational must NEVER have image`);
    }
  }

  // Check FAQs & comparisonTable & directAnswer
  if (!art.directAnswer || art.directAnswer.split(/\s+/).length < 30) {
    itemErrors.push(`directAnswer too short`);
  }
  if (!art.comparisonTable || !art.comparisonTable.rows?.length) {
    itemErrors.push(`missing comparisonTable`);
  }
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    itemErrors.push(`requires >= 3 FAQs`);
  }

  // Check banned AI clichés
  const fullLower = JSON.stringify(art).toLowerCase();
  for (const cliche of BANNED_CLICHES) {
    if (fullLower.includes(cliche)) {
      itemErrors.push(`contains banned AI cliche "${cliche}"`);
    }
  }

  // Check dates & vault alignment
  if (art.seoStatus !== item.seoStatus || art.releaseAt !== item.releaseAt) {
    art.seoStatus = item.seoStatus;
    art.releaseAt = item.releaseAt;
    art.publishedAt = item.releaseAt;
    art.updatedAt = item.releaseAt;
  }

  // Check image rules
  if (item.requiresImage) {
    const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (strictMode || fs.existsSync(imgPath)) {
      if (!fs.existsSync(imgPath)) {
        itemErrors.push(`missing required image public/images/articles/${item.slug}.webp`);
      } else {
        const bytes = fs.statSync(imgPath).size;
        if (bytes >= 100 * 1024 || bytes < 4096) {
          itemErrors.push(`invalid image size ${bytes} bytes (must be 4KB..<100KB)`);
        } else {
          art.requiresImage = true;
          art.imagePath = `/images/articles/${item.slug}.webp`;
          imgValid++;
        }
      }
    }
  } else {
    art.requiresImage = false;
    art.imagePath = null;
    art.imageAlt = null;
  }

  // Verify no relatedClusterSlugs point to future vault items
  for (const rs of art.relatedClusterSlugs || []) {
    const target = bySlug.get(rs);
    if (!target || target.releaseAt > item.releaseAt) {
      itemErrors.push(`invalid or future relatedClusterSlug: ${rs}`);
    }
  }

  // Verify any inline markdown links in sections target valid existing slugs with releaseAt <= item.releaseAt
  const secText = (art.sections || []).flatMap((s) => s.paragraphs || []).join(" ");
  const linkRe = /\]\(\/([a-z0-9-]+)\/([a-z0-9-]+)\/?\)/g;
  let m;
  while ((m = linkRe.exec(secText)) !== null) {
    const [, linkedCluster, linkedSlug] = m;
    const target = bySlug.get(linkedSlug);
    if (!target || target.cluster !== linkedCluster) {
      itemErrors.push(`broken inline link /${linkedCluster}/${linkedSlug}/`);
    } else if (target.releaseAt > item.releaseAt) {
      itemErrors.push(`inline link to future vault page /${linkedCluster}/${linkedSlug}/ (${target.releaseAt} > ${item.releaseAt})`);
    }
  }

  if (itemErrors.length > 0) {
    failures.push(`${item.slug}: ${itemErrors.join("; ")}`);
  } else {
    validCount++;
    if (art.type === "transactional") {
      txValid++;
      minTxWords = Math.min(minTxWords, words);
      maxTxWords = Math.max(maxTxWords, words);
    } else {
      infValid++;
      minInfWords = Math.min(minInfWords, words);
      maxInfWords = Math.max(maxInfWords, words);
    }
    if (syncStatus) {
      fs.writeFileSync(filePath, JSON.stringify(art, null, 2) + "\n", "utf8");
      item.status = "completed";
    }
  }
}

if (syncStatus) {
  const lines = plan.map((r) => JSON.stringify(r));
  fs.writeFileSync(PLAN_PATH, `[\n${lines.join(",\n")}\n]\n`, "utf8");
}

// Check image directory cap & server-only / canonical / affiliate code invariants
const diskImages = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (diskImages.length > 20) {
  failures.push(`IMAGE CAP EXCEEDED: ${diskImages.length} images on disk (max 20)`);
}
if (strictMode && diskImages.length !== 20) {
  failures.push(`Expected exact 20 images on disk, found ${diskImages.length}`);
}

const layoutSrc = fs.readFileSync(path.join(ROOT, "src", "app", "layout.tsx"), "utf8");
if (/alternates\s*:\s*\{[^}]*canonical/i.test(layoutSrc)) {
  failures.push("RootLayout must NOT declare a global canonical tag");
}
const articlesLibSrc = fs.readFileSync(path.join(ROOT, "src", "lib", "articles.ts"), "utf8");
if (!articlesLibSrc.includes('import "server-only"')) {
  failures.push('src/lib/articles.ts must import "server-only"');
}

console.log("=== ARTICLE & SITE QUALITY AUDIT ===");
console.log(`Valid articles on disk: ${validCount} / ${plan.length} (TX: ${txValid}, INFO: ${infValid})`);
if (txValid > 0) console.log(`  Transactional word range: ${minTxWords} .. ${maxTxWords} words (floor 1100)`);
if (infValid > 0) console.log(`  Informational word range: ${minInfWords} .. ${maxInfWords} words (floor 850)`);
console.log(`Images on disk: ${diskImages.length} / 20 (verified matched: ${imgValid})`);
if (fs.existsSync(USED_PROMPTS_PATH)) {
  const used = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  const uniqueSigs = new Set(used.map((u) => u.signature));
  console.log(`Logged unique image prompts: ${used.length} (unique signatures: ${uniqueSigs.size})`);
  if (strictMode && (used.length !== 20 || uniqueSigs.size !== 20)) {
    failures.push(`Expected 20 unique logged image prompts, got ${used.length} / ${uniqueSigs.size}`);
  }
}

if (failures.length > 0) {
  console.error(`\nAUDIT FAILED (${failures.length} issues):`);
  for (const f of failures.slice(0, 40)) console.error("  [FAIL]", f);
  process.exit(1);
}
console.log("\nAUDIT PASSED WITH 0 ERRORS.");
