import { getPublishedArticles } from "@/lib/articles";
import { LAUNCH_DATE, canonicalUrl } from "@/lib/site";

export const revalidate = 86400;

export async function GET() {
  const articles = getPublishedArticles().filter(
    (a) => a.type === "informational"
  );

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    articles
      .map((a) => {
        const lastmod = a.updatedAt || a.releaseAt || LAUNCH_DATE;
        return `  <url>\n    <loc>${canonicalUrl(`/${a.cluster}/${a.slug}`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>0.75</priority>\n  </url>`;
      })
      .join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
