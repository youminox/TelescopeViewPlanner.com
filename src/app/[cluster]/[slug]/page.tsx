import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllRenderableArticles,
  getArticleBySlug,
  getDynamicRelatedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL, canonicalUrl } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({
    cluster: a.cluster,
    slug: a.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) return {};

  const published = isArticlePublished(article);
  const url = canonicalUrl(`/${article.cluster}/${article.slug}`);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: url,
    },
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_DOMAIN,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt || article.releaseAt,
      modifiedTime: article.updatedAt || article.releaseAt,
      ...(article.requiresImage && article.imagePath
        ? {
            images: [
              {
                url: `${SITE_URL}${article.imagePath}`,
                width: 960,
                height: 640,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.cluster !== cluster) {
    notFound();
  }

  const published = isArticlePublished(article);
  const related = getDynamicRelatedArticles(article, 6);

  return (
    <ArticleLayout
      article={article}
      isPublished={published}
      related={related}
    />
  );
}
