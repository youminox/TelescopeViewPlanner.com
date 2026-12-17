import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AmazonGearRow } from "@/components/AmazonProductCard";
import { CLUSTER_GEAR } from "@/lib/amazon";
import {
  getPublishedArticlesByCluster,
  toArticleCardDTO,
} from "@/lib/articles";
import {
  CLUSTERS,
  CLUSTER_MAP,
  PAGE_SIZE,
  SITE_DOMAIN,
  SITE_URL,
  canonicalUrl,
} from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) return {};
  const url = canonicalUrl(`/${cluster}`);
  return {
    title: `${meta.name} | ${SITE_DOMAIN}`,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${meta.name} — ${SITE_DOMAIN}`,
      description: meta.description,
    },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = CLUSTER_MAP[cluster];
  if (!meta) notFound();

  const published = getPublishedArticlesByCluster(cluster).map(toArticleCardDTO);
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  const pageItems = published.slice(0, PAGE_SIZE);
  const gear = CLUSTER_GEAR[cluster] || CLUSTER_GEAR.telescopes;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: meta.name,
        item: canonicalUrl(`/${cluster}`),
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8e8e98] mb-5"
      >
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <span className="text-[#b9b68a]">{meta.name}</span>
      </nav>

      <header className="hud-grid-bg border border-white/12 bg-[#1c1c1f] p-6 sm:p-10 mb-10 space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span className="text-[#969369]">SILO HUB {meta.code}</span>
          <span className="text-white/25">//</span>
          <span className="text-[#57d6ff]">{published.length} ACTIVE ARTICLES</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white max-w-4xl">
          {meta.name}
        </h1>
        <p className="text-sm sm:text-base text-[#b6b6be] max-w-3xl leading-relaxed">
          {meta.description}
        </p>
        <div className="pt-2">
          <Link href="/#simulator" className="btn-reticle">
            Open Eyepiece View Simulator
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pageItems.map((art) => (
          <Link
            key={art.slug}
            href={`/${art.cluster}/${art.slug}/`}
            className="hud-card group flex flex-col justify-between overflow-hidden"
          >
            {art.requiresImage && art.imagePath ? (
              <div className="aspect-[3/2] bg-[#111114] border-b border-white/10 overflow-hidden">
                <img
                  src={art.imagePath}
                  alt={art.imageAlt || art.title}
                  width={960}
                  height={640}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            ) : null}
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span
                    className={
                      art.type === "transactional"
                        ? "text-[#e6e4c1] bg-[#5a5942]/45 border border-[#969369]/50 px-2 py-0.5"
                        : "text-[#57d6ff] bg-[#57d6ff]/10 border border-[#57d6ff]/30 px-2 py-0.5"
                    }
                  >
                    {art.badgeText}
                  </span>
                  <span className="text-[#8e8e98]">{art.readTimeMinutes} min</span>
                </div>
                <h2 className="font-display text-lg font-bold text-white group-hover:text-[#57d6ff] transition-colors leading-snug">
                  {art.title}
                </h2>
                <p className="text-xs text-[#a6a6ae] leading-relaxed line-clamp-3">
                  {art.metaDescription}
                </p>
              </div>
              <div className="pt-3 border-t border-white/8 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#969369]">
                <span>{art.publishedAt}</span>
                <span>Read →</span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Crawlable HTML Pagination (<= 24 cards per page) */}
      {totalPages > 1 ? (
        <nav
          aria-label="Category pagination"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 font-mono text-xs"
        >
          <span className="px-3.5 py-2 bg-[#5a5942] border border-[#969369] text-white">
            Page 1 of {totalPages}
          </span>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/${cluster}/page/${p}/`}
              className="px-3.5 py-2 bg-[#1c1c1f] border border-white/15 text-[#c6c6ce] hover:border-[#969369] hover:text-white"
            >
              {p}
            </Link>
          ))}
        </nav>
      ) : null}

      <AmazonGearRow
        items={gear}
        heading={`Top Verified ${meta.shortName} on Amazon`}
      />
    </div>
  );
}
