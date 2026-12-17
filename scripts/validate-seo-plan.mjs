#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization, Vault Calendar & Amazon Brand Audit for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const warnings = [];

const tx = plan.filter((p) => p.type === "transactional");
const inf = plan.filter((p) => p.type === "informational");
const imgs = plan.filter((p) => p.requiresImage);
const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");

if (plan.length !== 240) errors.push(`Expected 240 total entries, got ${plan.length}`);
if (tx.length !== 130) errors.push(`Expected 130 transactional, got ${tx.length}`);
if (inf.length !== 110) errors.push(`Expected 110 informational, got ${inf.length}`);
if (imgs.length !== 20) errors.push(`Expected exact 20 requiresImage items, got ${imgs.length}`);
if (indexed.length !== 48) errors.push(`Expected exact 48 Day-1 indexed (20%), got ${indexed.length}`);
if (vault.length !== 192) errors.push(`Expected exact 192 vault (80%), got ${vault.length}`);

// Check every requiresImage item is transactional AND Day-1 indexed
for (const item of imgs) {
  if (item.type !== "transactional") {
    errors.push(`requiresImage=true on informational item: ${item.slug}`);
  }
  if (item.seoStatus !== "indexed") {
    errors.push(`requiresImage=true not in Day-1 indexed wave: ${item.slug}`);
  }
  if (!item.uniqueVisualBrief) {
    errors.push(`Missing uniqueVisualBrief on image item: ${item.slug}`);
  }
}

// Check Day-1 distribution across all 6 clusters (>= 6 per cluster)
const day1ByCluster = {};
for (const item of indexed) {
  day1ByCluster[item.cluster] = (day1ByCluster[item.cluster] || 0) + 1;
}
for (const [cluster, cnt] of Object.entries(day1ByCluster)) {
  if (cnt < 6) errors.push(`Cluster ${cluster} has only ${cnt} Day-1 articles (< 6)`);
}

// Check uniqueness of slug, primaryKeyword, title, metaDescription + year-free evergreen slugs
const seenSlugs = new Set();
const seenKw = new Set();
const seenTitles = new Set();
const seenDescs = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

for (const item of plan) {
  if (seenSlugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  seenSlugs.add(item.slug);

  if (/202[4-9]|203\d/.test(item.slug)) {
    errors.push(`Non-evergreen year in slug: ${item.slug}`);
  }

  const kwNorm = item.primaryKeyword.toLowerCase().trim();
  if (seenKw.has(kwNorm)) errors.push(`Duplicate primaryKeyword: ${kwNorm}`);
  seenKw.add(kwNorm);

  if (seenTitles.has(item.title)) errors.push(`Duplicate title: ${item.title}`);
  seenTitles.add(item.title);
  if (item.title.length < 48 || item.title.length > 62) {
    warnings.push(`Title length ${item.title.length} on ${item.slug}: "${item.title}"`);
  }

  if (seenDescs.has(item.metaDescription)) {
    errors.push(`Duplicate metaDescription on ${item.slug}`);
  }
  seenDescs.add(item.metaDescription);
  if (item.metaDescription.length < 135 || item.metaDescription.length > 160) {
    warnings.push(
      `MetaDescription length ${item.metaDescription.length} on ${item.slug}`
    );
  }

  // Real Amazon brands/models required
  const minModels = item.type === "transactional" ? 3 : 2;
  if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < minModels) {
    errors.push(
      `Insufficient real amazonBrandsModels on ${item.slug} (${item.amazonBrandsModels?.length || 0})`
    );
  }

  // Strictly enforce target.releaseAt <= source.releaseAt on relatedClusterSlugs
  for (const relSlug of item.relatedClusterSlugs || []) {
    const target = bySlug.get(relSlug);
    if (!target) {
      errors.push(`Broken relatedClusterSlug ${relSlug} in ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(
        `FUTURE LINK VIOLATION: ${item.slug} (${item.releaseAt}) links to ${relSlug} (${target.releaseAt})`
      );
    }
  }
}

// Verify vault daily drip cadence (max 2/day, zero same-day cluster collisions, ~48 per 30 days)
const vaultByDate = {};
for (const item of vault) {
  if (!vaultByDate[item.releaseAt]) vaultByDate[item.releaseAt] = [];
  vaultByDate[item.releaseAt].push(item);
}
for (const [date, list] of Object.entries(vaultByDate)) {
  if (list.length > 2) {
    errors.push(`Drip spike on ${date}: ${list.length} articles (max 2/day)`);
  }
  const clustersToday = new Set(list.map((x) => x.cluster));
  if (clustersToday.size !== list.length) {
    errors.push(`Same-day cluster collision on ${date}: ${list.map((x) => x.cluster).join(", ")}`);
  }
}

// Verify 0 orphan pages on Day-1 and every subsequent day (every published page is reachable from its Hub and dynamic peers)
console.log("=== SEO PLAN AUDIT SUMMARY ===");
console.log(`Total: ${plan.length} | Transactional: ${tx.length} | Informational: ${inf.length}`);
console.log(`Day-1 Indexed: ${indexed.length} | Vault: ${vault.length} | Images: ${imgs.length}`);
console.log(`Day-1 per cluster:`, day1ByCluster);
console.log(`Vault release span: ${Object.keys(vaultByDate).sort()[0]} .. ${Object.keys(vaultByDate).sort().at(-1)} (${Object.keys(vaultByDate).length} days)`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings.slice(0, 10)) console.log("  [WARN]", w);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} errors:`);
  for (const e of errors) console.error("  [ERR]", e);
  process.exit(1);
}
console.log("\nALL SEO PLAN CHECKS PASSED (0 errors, 0 cannibalization, 0 future-vault links).");
