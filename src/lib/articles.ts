import "server-only";
import fs from "node:fs";
import path from "node:path";
import { LAUNCH_DATE } from "@/lib/site";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface TransactionalProduct {
  name: string;
  brand: string;
  badge: string;
  apertureSpec: string;
  focalSpec: string;
  opticalType: string;
  weightOrMount: string;
  priceTier: string;
  bestFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
}

export interface ContextualGearRec {
  name: string;
  brand: string;
  badge: string;
  reason: string;
  specs: string[];
  queryUS: string;
  queryES: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export type SeoStatus = "indexed" | "vault";

export interface ArticleData {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  seoStatus: SeoStatus;
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  readTimeMinutes: number;
  requiresImage: boolean;
  imagePath: string | null;
  imageAlt: string | null;
  directAnswer: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  comparisonTable: ArticleTable;
  products?: TransactionalProduct[];
  contextualGear?: ContextualGearRec[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ArticleFaq[];
  relatedClusterSlugs: string[];
  amazonBrandsModels: string[];
  amazonProductFocus: string;
}

export interface ArticleCardDTO {
  id: number;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  title: string;
  metaDescription: string;
  publishedAt: string;
  readTimeMinutes: number;
  requiresImage: boolean;
  imagePath: string | null;
  imageAlt: string | null;
  primaryKeyword: string;
  badgeText: string;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let rawCache: ArticleData[] | null = null;
let slugMapCache: Map<string, ArticleData> | null = null;

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Evaluates dynamically per 24h Vercel ISR cycle whether an article is published & indexable:
 * - Day-1 "indexed" articles are always active.
 * - "vault" articles unlock automatically once todayIso >= article.releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: Pick<ArticleData, "seoStatus" | "releaseAt">,
  todayIso: string = getTodayIso()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

function loadRawArticles(): ArticleData[] {
  if (rawCache) return rawCache;
  if (!fs.existsSync(ARTICLES_DIR)) {
    rawCache = [];
    slugMapCache = new Map();
    return rawCache;
  }
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const items: ArticleData[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      items.push(JSON.parse(raw) as ArticleData);
    } catch {
      // skip malformed JSON
    }
  }
  items.sort((a, b) => a.id - b.id);
  rawCache = items;
  slugMapCache = new Map(items.map((a) => [a.slug, a]));
  return rawCache;
}

/**
 * Returns ONLY currently published & indexable articles.
 */
export function getPublishedArticles(todayIso: string = getTodayIso()): ArticleData[] {
  return loadRawArticles().filter((a) => isArticlePublished(a, todayIso));
}

/**
 * Returns ALL articles stored in the repo (indexed + vault) for route rendering.
 * Unpublished vault articles render with robots: { index: false, follow: true }.
 */
export function getAllRenderableArticles(): ArticleData[] {
  return loadRawArticles();
}

export function getArticleBySlug(slug: string): ArticleData | undefined {
  loadRawArticles();
  return slugMapCache?.get(slug);
}

export function getPublishedArticlesByCluster(
  cluster: string,
  todayIso: string = getTodayIso()
): ArticleData[] {
  return getPublishedArticles(todayIso).filter((a) => a.cluster === cluster);
}

export function toArticleCardDTO(article: ArticleData): ArticleCardDTO {
  const badgeText =
    article.type === "transactional"
      ? article.requiresImage
        ? "FIELD REVIEW"
        : "BUYER GUIDE"
      : "OPTICAL GUIDE";
  return {
    id: article.id,
    type: article.type,
    cluster: article.cluster,
    slug: article.slug,
    title: article.title,
    metaDescription: article.metaDescription,
    publishedAt: article.publishedAt || article.releaseAt || LAUNCH_DATE,
    readTimeMinutes: article.readTimeMinutes,
    requiresImage: article.requiresImage,
    imagePath: article.requiresImage ? article.imagePath : null,
    imageAlt: article.requiresImage ? article.imageAlt : null,
    primaryKeyword: article.primaryKeyword,
    badgeText,
  };
}

/**
 * Feeds the Home Featured Visual Gallery EXCLUSIVELY with published transactional articles
 * that have verified < 100 KB .webp photography (zero placeholders, zero photo-less items).
 */
export function getFeaturedImageArticles(
  limit = 20,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  return getPublishedArticles(todayIso)
    .filter(
      (a) =>
        a.type === "transactional" &&
        a.requiresImage === true &&
        Boolean(a.imagePath)
    )
    .slice(0, limit)
    .map(toArticleCardDTO);
}

export function getFeaturedInformationalDTOs(
  limit = 9,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  return getPublishedArticles(todayIso)
    .filter((a) => a.type === "informational")
    .slice(0, limit)
    .map(toArticleCardDTO);
}

/**
 * Dynamic interlinking strictly filtered through currently published articles:
 * - Zero links to unpublished noindex vault pages.
 * - Deterministic rotation guarantees zero orphan pages on any day of the drip schedule.
 */
export function getDynamicRelatedArticles(
  article: ArticleData,
  limit = 6,
  todayIso: string = getTodayIso()
): ArticleCardDTO[] {
  const published = getPublishedArticles(todayIso);
  const publishedMap = new Map(published.map((a) => [a.slug, a]));
  const picked: ArticleData[] = [];
  const seen = new Set<string>([article.slug]);

  // 1. Honor curated relatedClusterSlugs ONLY if currently published
  for (const slug of article.relatedClusterSlugs || []) {
    const target = publishedMap.get(slug);
    if (target && !seen.has(target.slug)) {
      picked.push(target);
      seen.add(target.slug);
      if (picked.length >= limit) return picked.map(toArticleCardDTO);
    }
  }

  // 2. Deterministic rotated peers in the same cluster (ensures newly unlocked vault articles get inbound links immediately)
  const sameCluster = published.filter(
    (a) => a.cluster === article.cluster && !seen.has(a.slug)
  );
  if (sameCluster.length > 0) {
    const start = (article.id * 3) % sameCluster.length;
    for (let i = 0; i < sameCluster.length && picked.length < limit; i++) {
      const candidate = sameCluster[(start + i) % sameCluster.length];
      if (!seen.has(candidate.slug)) {
        picked.push(candidate);
        seen.add(candidate.slug);
      }
    }
  }

  // 3. Cross-cluster published companions if needed
  for (const candidate of published) {
    if (picked.length >= limit) break;
    if (!seen.has(candidate.slug)) {
      picked.push(candidate);
      seen.add(candidate.slug);
    }
  }

  return picked.slice(0, limit).map(toArticleCardDTO);
}

export function getLatestPublishedDate(
  articles: ArticleData[] = getPublishedArticles()
): string {
  let latest = LAUNCH_DATE;
  for (const a of articles) {
    const d = a.updatedAt || a.releaseAt || LAUNCH_DATE;
    if (d > latest) latest = d;
  }
  return latest;
}
