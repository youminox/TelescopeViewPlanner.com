import type { ReactNode } from "react";
import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import type { ArticleCardDTO, ArticleData } from "@/lib/articles";
import { CLUSTER_GEAR } from "@/lib/amazon";
import {
  CLUSTER_MAP,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
  canonicalUrl,
} from "@/lib/site";

interface ArticleLayoutProps {
  article: ArticleData;
  isPublished: boolean;
  related: ArticleCardDTO[];
}

const INLINE_LINK_RE = /\[([^\]]+)\]\((\/[a-z0-9-]+\/[a-z0-9-]+\/?)\)/g;

function renderParagraphWithLinks(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  INLINE_LINK_RE.lastIndex = 0;
  while ((match = INLINE_LINK_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const rawHref = match[2];
    const href = rawHref.endsWith("/") ? rawHref : `${rawHref}/`;
    parts.push(
      <Link
        key={`${match.index}-${href}`}
        href={href}
        className="text-[#57d6ff] underline decoration-[#57d6ff]/40 underline-offset-4 hover:text-white transition-colors"
      >
        {label}
      </Link>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex === 0) return text;
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

export default function ArticleLayout({
  article,
  isPublished,
  related,
}: ArticleLayoutProps) {
  const clusterMeta = CLUSTER_MAP[article.cluster];
  const clusterName = clusterMeta?.name || article.cluster;
  const pageCanonical = canonicalUrl(`/${article.cluster}/${article.slug}`);

  const fallbackGear = (CLUSTER_GEAR[article.cluster] || CLUSTER_GEAR.telescopes).slice(0, 2);

  // Clean JSON-LD: BreadcrumbList + Article (+ ItemList on transactional).
  // Strictly NO invented AggregateRating and NO spammy FAQPage schema.
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: canonicalUrl(`/${article.cluster}`),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: pageCanonical,
      },
    ],
  };

  const articleSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt || article.releaseAt,
    dateModified: article.updatedAt || article.releaseAt,
    inLanguage: "en-US",
    mainEntityOfPage: pageCanonical,
    author: {
      "@type": "Organization",
      name: `${SITE_DOMAIN} Optical Editorial Desk`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };

  if (article.requiresImage && article.imagePath) {
    articleSchema.image = `${SITE_URL}${article.imagePath}`;
  }

  const itemListSchema =
    article.type === "transactional" &&
    article.products &&
    article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: article.products.length,
          itemListElement: article.products.map((prod, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: prod.name,
          })),
        }
      : null;

  const tocItems = [
    ...(article.comparisonTable
      ? [{ id: "optical-table", label: article.comparisonTable.caption }]
      : []),
    ...(article.products && article.products.length > 0
      ? [{ id: "tested-models", label: "Tested Models & Specs Breakdown" }]
      : []),
    ...article.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(article.buyersGuide
      ? [{ id: "buyers-guide", label: article.buyersGuide.heading }]
      : []),
    { id: "faqs", label: "Frequently Asked Questions" },
  ];

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {itemListSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      ) : null}

      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        {/* Visible Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8e8e98] mb-5"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/${article.cluster}/`}
            className="hover:text-white transition-colors text-[#b9b68a]"
          >
            {clusterMeta?.shortName || article.cluster}
          </Link>
          <span>/</span>
          <span className="text-[#d4d4dc] truncate max-w-[260px] sm:max-w-md">
            {article.title}
          </span>
        </nav>

        {/* Vault Notice if accessed directly prior to scheduled ISR release date */}
        {!isPublished ? (
          <div className="mb-6 border border-amber-400/40 bg-amber-500/10 px-4 py-3 font-mono text-xs text-amber-200">
            SCHEDULED PREVIEW // Planned editorial release date:{" "}
            <strong>{article.releaseAt}</strong> (currently marked{" "}
            <code>noindex, follow</code>).
          </div>
        ) : null}

        {/* Affiliate Transparency Banner (Top of page compliance) */}
        <div className="mb-6 border border-white/10 bg-[#1d1d20] px-4 py-2.5 text-xs text-[#a6a6ae] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#d4d4dc]">Affiliate Disclosure:</strong>{" "}
            {SITE_DOMAIN} is reader-supported. When you buy telescopes or optics
            via Amazon links on this page, we may earn an affiliate commission at
            no extra cost to you.
          </span>
          <Link
            href="/affiliate-disclosure/"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#969369] hover:underline"
          >
            Full Policy →
          </Link>
        </div>

        {/* ============================================================
            TWO DISTINCT HEADER TEMPLATES:
            Variant A (Exact 20 Flagship Transactional with <100 KB WebP)
            Variant B (Typographic HUD Header — Zero empty image boxes)
            ============================================================ */}
        {article.requiresImage && article.imagePath ? (
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center border border-white/12 bg-[#1c1c1f] p-5 sm:p-8 mb-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-[#5a5942] text-white px-2.5 py-1 border border-[#969369]">
                  FIELD COMPARISON
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a6a6ae] border border-white/10 px-2.5 py-1">
                  {clusterMeta?.shortName || article.cluster}
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {article.title}
              </h1>
              <p className="text-sm sm:text-base text-[#c4c4cc] leading-relaxed">
                {article.directAnswer}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-[11px] text-[#9a9aa4] border-t border-white/10">
                <span>Published {article.publishedAt || article.releaseAt}</span>
                <span>•</span>
                <span>{article.readTimeMinutes} min read</span>
                <span>•</span>
                <span>{article.wordCount.toLocaleString()} words</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="relative border border-[#969369]/55 p-1.5 bg-[#121215]">
                <img
                  src={article.imagePath}
                  alt={article.imageAlt || article.title}
                  width={960}
                  height={640}
                  className="w-full h-auto block object-cover aspect-[3/2]"
                />
                <figcaption className="mt-2 px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8e8e98] flex justify-between">
                  <span>{article.primaryKeyword}</span>
                  <span>VERIFIED OPTICS DESK</span>
                </figcaption>
              </figure>
            </div>
          </header>
        ) : (
          <header className="relative hud-grid-bg border border-white/12 bg-[#1c1c1f] p-6 sm:p-9 mb-10">
            <div className="max-w-4xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-[#5a5942]/45 text-[#e8e6c5] px-2.5 py-1 border border-[#969369]/60">
                  {article.type === "transactional"
                    ? "MODEL REVIEW & COMPARISON"
                    : "OPTICAL FIELD GUIDE"}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a6a6ae] border border-white/10 px-2.5 py-1">
                  {clusterMeta?.code} // {clusterName}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#57d6ff] border border-[#57d6ff]/30 px-2.5 py-1">
                  {article.readTimeMinutes} MIN READ
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.05]">
                {article.title}
              </h1>

              {/* Featured Snippet / Quick Verdict Direct Answer Callout */}
              <div className="mt-4 border-l-2 border-[#969369] bg-[#141417]/90 p-4 sm:p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369] mb-1.5">
                  {article.type === "transactional"
                    ? "QUICK VERDICT"
                    : "DIRECT ANSWER"}
                </p>
                <p className="text-sm sm:text-base text-[#e2e2e8] leading-relaxed">
                  {article.directAnswer}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3 font-mono text-[11px] text-[#9a9aa4] border-t border-white/10">
                <span>Optical Editorial Desk · {SITE_DOMAIN}</span>
                <span>•</span>
                <span>Updated {article.updatedAt || article.releaseAt}</span>
                <span>•</span>
                <span>{article.wordCount.toLocaleString()} words</span>
              </div>
            </div>
          </header>
        )}

        {/* Main Content + Sticky Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-10 min-w-0">
            {/* Key Takeaways Box (prunex1.com retention pattern) */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 ? (
              <section className="border border-[#969369]/40 bg-[#1d1d21] p-5 sm:p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369] mb-3">
                  KEY OPTICAL TAKEAWAYS
                </p>
                <ul className="space-y-2.5 text-sm text-[#dcdce4]">
                  {article.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#57d6ff] mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Mobile TOC */}
            <nav
              aria-label="Table of contents"
              className="lg:hidden border border-white/10 bg-[#1a1a1d] p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#969369] mb-2.5">
                Jump To Section
              </p>
              <ul className="space-y-1.5 text-xs font-mono">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[#c6c6ce] hover:text-white transition-colors"
                    >
                      ▸ {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Above-the-Fold Optical Comparison Table */}
            {article.comparisonTable ? (
              <section id="optical-table" className="scroll-mt-24 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-white">
                    {article.comparisonTable.caption}
                  </h2>
                </div>
                <div className="overflow-x-auto border border-white/12 bg-[#1a1a1d]">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#232328] border-b border-white/12 font-mono text-[11px] uppercase tracking-[0.1em] text-[#c8c59b]">
                        {article.comparisonTable.headers.map((h, i) => (
                          <th key={i} className="px-3.5 py-3 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/8 text-[#d4d4dc]">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="hover:bg-white/[0.025] transition-colors"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-3 ${
                                cIdx === 0
                                  ? "font-semibold text-white whitespace-nowrap"
                                  : "text-[#c4c4cc]"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            {/* Transactional Individual Real-Model Product Reviews */}
            {article.type === "transactional" &&
            article.products &&
            article.products.length > 0 ? (
              <section id="tested-models" className="scroll-mt-24 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#969369]">
                    IN-DEPTH HARDWARE EVALUATION
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                    Verified Amazon Models Compared
                  </h2>
                </div>

                {article.products.map((prod, idx) => (
                  <div
                    key={idx}
                    className="hud-card p-5 sm:p-7 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6e4c1] bg-[#5a5942]/50 border border-[#969369]/60 px-2 py-0.5">
                          #{idx + 1} · {prod.badge}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-2">
                          {prod.name}
                        </h3>
                        <p className="font-mono text-xs text-[#969369] mt-0.5">
                          {prod.brand} · Best for: {prod.bestFor}
                        </p>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-1 border border-white/15 text-[#d4d4dc]">
                        {prod.priceTier}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-[11px]">
                      <div className="bg-[#151518] border border-white/8 p-2.5">
                        <span className="text-[#84848e] block text-[9px] uppercase">
                          Aperture / Size
                        </span>
                        <span className="text-white">{prod.apertureSpec}</span>
                      </div>
                      <div className="bg-[#151518] border border-white/8 p-2.5">
                        <span className="text-[#84848e] block text-[9px] uppercase">
                          Focal / Ratio
                        </span>
                        <span className="text-white">{prod.focalSpec}</span>
                      </div>
                      <div className="bg-[#151518] border border-white/8 p-2.5">
                        <span className="text-[#84848e] block text-[9px] uppercase">
                          Optical Design
                        </span>
                        <span className="text-white">{prod.opticalType}</span>
                      </div>
                      <div className="bg-[#151518] border border-white/8 p-2.5">
                        <span className="text-[#84848e] block text-[9px] uppercase">
                          Mount / Weight
                        </span>
                        <span className="text-white">{prod.weightOrMount}</span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#d4d4dc] leading-relaxed">
                      {prod.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      <div className="bg-[#161a17] border border-emerald-500/20 p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300 mb-2">
                          Strengths
                        </p>
                        <ul className="space-y-1.5 text-xs text-[#d6ded8]">
                          {prod.pros.map((p, pi) => (
                            <li key={pi} className="flex gap-2">
                              <span className="text-emerald-400">+</span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-[#1c1616] border border-rose-500/20 p-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-rose-300 mb-2">
                          Trade-Offs
                        </p>
                        <ul className="space-y-1.5 text-xs text-[#dfd5d5]">
                          {prod.cons.map((c, ci) => (
                            <li key={ci} className="flex gap-2">
                              <span className="text-rose-400">−</span>
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <AmazonButton
                        queryUS={prod.queryUS}
                        queryES={prod.queryES}
                        label={`Check ${prod.brand} Price on Amazon`}
                        variant="reticle"
                      />
                      <Link
                        href="/#simulator"
                        className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57d6ff] hover:underline"
                      >
                        Simulate This Aperture →
                      </Link>
                    </div>
                  </div>
                ))}
              </section>
            ) : null}

            {/* Editorial Sections */}
            {article.sections.map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 space-y-4"
              >
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-white">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, pi) => (
                  <p
                    key={pi}
                    className="text-[15px] sm:text-base text-[#cfcfd8] leading-[1.78]"
                  >
                    {renderParagraphWithLinks(p)}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 ? (
                  <ul className="space-y-2 border-l-2 border-white/15 pl-4 py-1 text-sm sm:text-[15px] text-[#dcdce4]">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {/* Contextual Amazon Product Card injected naturally mid-article on Informational pages */}
                {article.type === "informational" && idx === 1 ? (
                  <div className="pt-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#969369] mb-3">
                      RECOMMENDED GEAR FOR THIS SETUP // AMAZON
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {article.contextualGear && article.contextualGear.length > 0
                        ? article.contextualGear.slice(0, 2).map((g, gi) => (
                            <AmazonProductCard
                              key={gi}
                              item={{
                                badge: g.badge,
                                brand: g.brand,
                                title: g.name,
                                subtitle: g.reason,
                                specs: g.specs,
                                queryUS: g.queryUS,
                                queryES: g.queryES,
                              }}
                            />
                          ))
                        : fallbackGear.map((g) => (
                            <AmazonProductCard key={g.id} item={g} />
                          ))}
                    </div>
                  </div>
                ) : null}
                {/* Inline Contextual Reading Block (strictly published-only peers) */}
                {idx === 2 && related.length > 0 ? (
                  <aside className="mt-4 border-l-2 border-[#57d6ff]/60 bg-[#17191d] px-4 py-3.5 space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57d6ff]">
                      CONTINUE EXPLORING THIS CLUSTER
                    </p>
                    <ul className="space-y-1 text-sm">
                      {related.slice(0, 2).map((rel) => (
                        <li key={rel.slug}>
                          <Link
                            href={`/${rel.cluster}/${rel.slug}/`}
                            className="text-[#e2e2ec] hover:text-[#57d6ff] underline decoration-white/20 underline-offset-4 transition-colors"
                          >
                            {rel.title} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </aside>
                ) : null}
              </section>
            ))}

            {/* Buyer's Guide Section (Transactional) */}
            {article.buyersGuide ? (
              <section
                id="buyers-guide"
                className="scroll-mt-24 border border-white/12 bg-[#1c1c20] p-6 sm:p-7 space-y-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369]">
                  SELECTION FRAMEWORK
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] text-[#cfcfd8] leading-[1.76]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ) : null}

            {/* Interactive FAQ Accordion (HTML details/summary — zero JS bloat) */}
            {article.faqs && article.faqs.length > 0 ? (
              <section id="faqs" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-bold text-white">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq, idx) => (
                    <details
                      key={idx}
                      open={idx === 0}
                      className="group border border-white/12 bg-[#1b1b1e] p-4 sm:p-5"
                    >
                      <summary className="list-none flex items-center justify-between gap-4 cursor-pointer font-display text-base sm:text-lg font-semibold text-white">
                        <span>{faq.question}</span>
                        <span className="font-mono text-xs text-[#969369] group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 pt-3 border-t border-white/8 text-sm sm:text-[15px] text-[#c4c4cc] leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Author & E-E-A-T Editorial Verification Box */}
            <section className="border border-white/12 bg-[#17171a] p-5 sm:p-6 flex flex-col sm:flex-row gap-4 justify-between items-start">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369]">
                  EDITORIAL VERIFICATION · E-E-A-T
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {SITE_DOMAIN} Optical Review Desk
                </h3>
                <p className="text-xs sm:text-sm text-[#a6a6ae] leading-relaxed max-w-2xl">
                  Published by {OWNER_NAME}. Every telescope specification,
                  magnification limit, true field of view calculation, and
                  Amazon model comparison is verified against manufacturer
                  optical datasheets and standard Dawes&apos; limit physics.
                </p>
              </div>
              <Link
                href="/about/"
                className="btn-reticle-ghost shrink-0"
              >
                How We Evaluate →
              </Link>
            </section>

            {/* Bottom Published-Only Related Guides Grid */}
            {related.length > 0 ? (
              <section className="pt-4 space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#969369]">
                  NEXT IN YOUR OBSERVING PLAN
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.slice(0, 4).map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/${rel.cluster}/${rel.slug}/`}
                      className="hud-card p-4 flex flex-col justify-between gap-2 group"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#969369]">
                        {rel.badgeText}
                      </span>
                      <span className="font-display text-base font-bold text-white group-hover:text-[#57d6ff] transition-colors leading-snug">
                        {rel.title}
                      </span>
                      <span className="font-mono text-[10px] text-[#8e8e98]">
                        {rel.readTimeMinutes} min read →
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          {/* Sticky Right Sidebar: TOC + Interactive Simulator Shortcut + Published-Only Related Guides */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <nav
              aria-label="On this page"
              className="hidden lg:block border border-white/12 bg-[#1b1b1e] p-5"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369] mb-3">
                TABLE OF CONTENTS
              </p>
              <ul className="space-y-2 text-xs font-mono">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[#bcbcc6] hover:text-white transition-colors block py-0.5"
                    >
                      ▸ {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Interactive Simulator Callout */}
            <div className="border border-[#969369]/45 bg-[#1d1d21] p-5 space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#57d6ff]">
                INTERACTIVE TOOL
              </p>
              <h3 className="font-display text-lg font-bold text-white">
                Test This Setup in Our Eyepiece Simulator
              </h3>
              <p className="text-xs text-[#b6b6be] leading-relaxed">
                Plug in any aperture, focal length, Barlow, and Bortle class to
                visualize Saturn, Jupiter, Mars, and M42 before buying optics.
              </p>
              <Link href="/#simulator" className="btn-reticle w-full">
                Open View Simulator
              </Link>
            </div>

            {/* Dynamically Filtered Published-Only Related Guides */}
            {related.length > 0 ? (
              <div className="border border-white/12 bg-[#1a1a1d] p-5 space-y-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#969369]">
                  RELATED IN {clusterMeta?.shortName?.toUpperCase() || "OPTICS"}
                </p>
                <ul className="divide-y divide-white/8">
                  {related.map((rel) => (
                    <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <Link
                        href={`/${rel.cluster}/${rel.slug}/`}
                        className="group block"
                      >
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#969369]">
                          {rel.badgeText}
                        </span>
                        <span className="block text-sm font-medium text-[#e4e4ec] group-hover:text-[#57d6ff] transition-colors mt-0.5 leading-snug">
                          {rel.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </article>
    </>
  );
}
