import { getLatestPublishedDate, getPublishedArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function GET() {
  const published = getPublishedArticles();
  const tx = published.filter((a) => a.type === "transactional");
  const info = published.filter((a) => a.type === "informational");

  const coreLastmod = getLatestPublishedDate(published);
  const txLastmod = getLatestPublishedDate(tx);
  const infoLastmod = getLatestPublishedDate(info);

  const entries = [
    { loc: `${SITE_URL}/sitemaps/core.xml`, lastmod: coreLastmod },
    { loc: `${SITE_URL}/sitemaps/transactional.xml`, lastmod: txLastmod },
    { loc: `${SITE_URL}/sitemaps/informational.xml`, lastmod: infoLastmod },
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map(
        (e) =>
          `  <sitemap>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n  </sitemap>`
      )
      .join("\n") +
    `\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
