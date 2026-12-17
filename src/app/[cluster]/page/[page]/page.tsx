import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublishedArticlesByCluster,
  toArticleCardDTO,
} from "@/lib/articles";
import {
  CLUSTER_MAP,
  PAGE_SIZE,
  SITE_DOMAIN,
  canonicalUrl,
} from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = CLUSTER_MAP[cluster];
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) return {};
  const url = canonicalUrl(`/${cluster}/page/${pageNum}`);
  return {
    title: `${meta.name} — Page ${pageNum} | ${SITE_DOMAIN}`,
    description: `${meta.description} Browse page ${pageNum} of verified reviews and observing guides.`,
    alternates: { canonical: url },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = CLUSTER_MAP[cluster];
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const published = getPublishedArticlesByCluster(cluster).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PAGE_SIZE;
  const pageItems = published.slice(start, start + PAGE_SIZE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8e8e98] mb-5"
      >
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href={`/${cluster}/`} className="hover:text-white">
          {meta.name}
        </Link>
        <span>/</span>
        <span className="text-[#b9b68a]">Page {pageNum}</span>
      </nav>

      <header className="border border-white/12 bg-[#1c1c1f] p-6 sm:p-8 mb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#969369]">
          SILO HUB {meta.code} // PAGE {pageNum} OF {totalPages}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-1">
          {meta.name} — Page {pageNum}
        </h1>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pageItems.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.cluster}/${art.slug}/`}
            className="hud-card p-5 flex flex-col justify-between gap-3 group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[#969369]">{art.badgeText}</span>
                <span className="text-[#8e8e98]">{art.readTimeMinutes} min</span>
              </div>
              <h2 className="font-display text-lg font-bold text-white group-hover:text-[#57d6ff] transition-colors leading-snug">
                {art.title}
              </h2>
              <p className="text-xs text-[#a6a6ae] leading-relaxed line-clamp-3">
                {art.metaDescription}
              </p>
            </div>
            <div className="pt-3 border-t border-white/8 flex items-center justify-between font-mono text-[10px] uppercase text-[#969369]">
              <span>{art.publishedAt}</span>
              <span>Read →</span>
            </div>
          </Link>
        ))}
      </section>

      <nav
        aria-label="Category pagination"
        className="mt-10 flex flex-wrap items-center justify-center gap-2 font-mono text-xs"
      >
        <Link
          href={pageNum === 2 ? `/${cluster}/` : `/${cluster}/page/${pageNum - 1}/`}
          className="px-3.5 py-2 bg-[#1c1c1f] border border-white/15 text-[#c6c6ce] hover:text-white"
        >
          ← Previous
        </Link>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link
            key={p}
            href={p === 1 ? `/${cluster}/` : `/${cluster}/page/${p}/`}
            className={`px-3.5 py-2 border ${
              p === pageNum
                ? "bg-[#5a5942] border-[#969369] text-white"
                : "bg-[#1c1c1f] border-white/15 text-[#c6c6ce] hover:text-white"
            }`}
          >
            {p}
          </Link>
        ))}
        {pageNum < totalPages ? (
          <Link
            href={`/${cluster}/page/${pageNum + 1}/`}
            className="px-3.5 py-2 bg-[#1c1c1f] border border-white/15 text-[#c6c6ce] hover:text-white"
          >
            Next →
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
