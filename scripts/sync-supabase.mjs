#!/usr/bin/env node
/**
 * Syncs TelescopeViewPlanner.com article metadata to Supabase (`telescopeviewplanner_articles`)
 * via the `telescopeviewplanner-chat` Edge Function `sync_articles` action.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/telescopeviewplanner-chat";
const SYNC_KEY = "tvp-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

const CLUSTER_NAMES = {
  telescopes: "Telescope Reviews & Optical Buyer Guides",
  "smart-goto-astro": "Smart Telescopes, GoTo Mounts & Astrophotography",
  "eyepieces-optics": "Eyepieces, Barlows & Optical Magnification Math",
  "filters-accessories": "Filters, Collimation, Finders & Dew/Power Gear",
  "planetary-viewing": "Planets, Moon, Solar & Planetary Cameras",
  "deep-sky-planning": "Deep-Sky Objects, Constellations & Astronomy Binoculars",
};

const today = new Date().toISOString().slice(0, 10);
const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const isPublished =
    a.seoStatus === "indexed" ||
    (a.seoStatus === "vault" && a.releaseAt && today >= a.releaseAt);
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.metaDescription,
    featured_image: a.requiresImage ? a.imagePath : null,
    read_time: `${a.readTimeMinutes} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")} ${(a.amazonBrandsModels || []).join(" ")}`.toLowerCase(),
    active: Boolean(isPublished),
  };
});

const CHUNK = 120;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}
console.log(
  `SUPABASE SYNC COMPLETE: ${synced} articles registered in telescopeviewplanner_articles.`
);
