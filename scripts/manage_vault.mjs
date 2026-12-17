#!/usr/bin/env node
/**
 * SEO Vault & ISR Drip Calendar Manager for TelescopeViewPlanner.com
 * Modeled after fuxion.site/scripts/manage_vault.py
 *
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs status --as-of 2027-02-15
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function isPublished(item, asOf) {
  const st = item.seoStatus ?? "indexed";
  if (st === "indexed") return true;
  if (st === "vault" && item.releaseAt) return asOf >= item.releaseAt;
  return false;
}

function parseArgs(argv) {
  const cmd = argv[2];
  const flags = {};
  for (let i = 3; i < argv.length; i++) {
    if (argv[i] === "--as-of" && argv[i + 1]) {
      flags.asOf = argv[++i];
    } else if (argv[i] === "--count" && argv[i + 1]) {
      flags.count = Number(argv[++i]);
    }
  }
  return { cmd, flags };
}

function loadPlan() {
  if (!fs.existsSync(PLAN_PATH)) {
    console.error(`Missing ${PLAN_PATH}. Run scripts/build-seo-plan.mjs first.`);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlanCompact(plan) {
  const lines = plan.map((row) => JSON.stringify(row));
  fs.writeFileSync(PLAN_PATH, `[\n${lines.join(",\n")}\n]\n`, "utf8");
}

function main() {
  const { cmd, flags } = parseArgs(process.argv);
  if (cmd !== "status" && cmd !== "release") {
    console.log("Usage:");
    console.log("  node scripts/manage_vault.mjs status [--as-of YYYY-MM-DD]");
    console.log("  node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }

  const plan = loadPlan();

  if (cmd === "status") {
    const asOf = flags.asOf || getTodayIso();
    const active = plan.filter((a) => isPublished(a, asOf));
    const day1 = plan.filter((a) => (a.seoStatus ?? "indexed") === "indexed");
    const unlocked = plan.filter(
      (a) => a.seoStatus === "vault" && a.releaseAt && asOf >= a.releaseAt
    );
    const pending = plan
      .filter((a) => a.seoStatus === "vault" && a.releaseAt && asOf < a.releaseAt)
      .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

    const diskCount = fs.existsSync(ARTICLES_DIR)
      ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).length
      : 0;
    const completedPlan = plan.filter((a) => a.status === "completed").length;

    console.log(`=== TELESCOPEVIEWPLANNER.COM SEO VAULT STATUS (as of ${asOf}) ===`);
    console.log(`Total planned articles:        ${plan.length} (completed: ${completedPlan}, files on disk: ${diskCount})`);
    console.log(`  Active & indexable now:      ${active.length} (${day1.length} Day-1 + ${unlocked.length} unlocked from vault)`);
    console.log(`  Scheduled in drip vault:     ${pending.length} (noindex, follow until releaseAt)`);
    console.log(`  With generated images:       ${plan.filter((a) => a.requiresImage).length} (all Day-1 indexed)`);

    const byClusterActive = {};
    for (const a of active) {
      byClusterActive[a.cluster] = (byClusterActive[a.cluster] || 0) + 1;
    }
    console.log("\nActive articles by cluster:");
    for (const [cluster, cnt] of Object.entries(byClusterActive).sort()) {
      console.log(`  ${cluster.padEnd(22)} ${cnt}`);
    }

    if (pending.length > 0) {
      const byMonth = {};
      for (const a of pending) {
        const ym = a.releaseAt.slice(0, 7);
        byMonth[ym] = (byMonth[ym] || 0) + 1;
      }
      console.log("\nUpcoming monthly drip schedule:");
      for (const ym of Object.keys(byMonth).sort()) {
        console.log(`  ${ym}: +${byMonth[ym]} articles`);
      }
      console.log("\nNext 10 scheduled releases:");
      for (const a of pending.slice(0, 10)) {
        console.log(
          `  ${a.releaseAt} | ${a.type.padEnd(13)} | [${a.cluster}] /${a.cluster}/${a.slug}/`
        );
      }
    }
    return;
  }

  if (cmd === "release") {
    const today = getTodayIso();
    const count = Math.max(1, Number.isFinite(flags.count) ? flags.count : 5);
    const pending = plan
      .filter((a) => a.seoStatus === "vault" && a.releaseAt && today < a.releaseAt)
      .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

    const promoted = pending.slice(0, count);
    for (const item of promoted) {
      item.seoStatus = "indexed";
      item.releaseAt = today;
      const articlePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
      if (fs.existsSync(articlePath)) {
        const art = JSON.parse(fs.readFileSync(articlePath, "utf8"));
        art.seoStatus = "indexed";
        art.releaseAt = today;
        art.publishedAt = today;
        art.updatedAt = today;
        fs.writeFileSync(articlePath, JSON.stringify(art, null, 2) + "\n", "utf8");
      }
    }
    savePlanCompact(plan);
    console.log(`Promoted ${promoted.length} vault articles to indexed (date=${today}):`);
    for (const item of promoted) {
      console.log(`  + /${item.cluster}/${item.slug}/ (${item.title})`);
    }
  }
}

main();
