import {
  getLatestPublishedDate,
  getPublishedArticles,
  getPublishedArticlesByCluster,
} from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE, PAGE_SIZE, SITE_URL, canonicalUrl } from "@/lib/site";

export const revalidate = 86400;

export async function GET() {
  const published = getPublishedArticles();
  const latestOverall = getLatestPublishedDate(published);

  const urls: Array<{ loc: string; lastmod: string; priority: string }> = [
    { loc: `${SITE_URL}/`, lastmod: latestOverall, priority: "1.0" },
    { loc: canonicalUrl("/about"), lastmod: LAUNCH_DATE, priority: "0.6" },
    { loc: canonicalUrl("/carlos-eden-lingan-borja"), lastmod: LAUNCH_DATE, priority: "0.7" },
    { loc: canonicalUrl("/affiliate-disclosure"), lastmod: LAUNCH_DATE, priority: "0.4" },
    { loc: canonicalUrl("/privacy-policy"), lastmod: LAUNCH_DATE, priority: "0.3" },
    { loc: canonicalUrl("/terms-of-service"), lastmod: LAUNCH_DATE, priority: "0.3" },
    { loc: canonicalUrl("/legal-notice"), lastmod: LAUNCH_DATE, priority: "0.3" },
  ];

  for (const c of CLUSTERS) {
    const clusterArts = getPublishedArticlesByCluster(c.slug);
    const clusterLastmod = getLatestPublishedDate(clusterArts);
    urls.push({
      loc: canonicalUrl(`/${c.slug}`),
      lastmod: clusterLastmod,
      priority: "0.9",
    });
    const totalPages = Math.ceil(clusterArts.length / PAGE_SIZE);
    for (let p = 2; p <= totalPages; p++) {
      urls.push({
        loc: canonicalUrl(`/${c.slug}/page/${p}`),
        lastmod: clusterLastmod,
        priority: "0.7",
      });
    }
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
