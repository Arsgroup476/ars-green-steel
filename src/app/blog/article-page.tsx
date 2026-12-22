import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleTemplate } from "@/components/blog-article-template";
import { cleanBlogTitle, getBlogArchiveArticle, getBlogExcerpt, toEditorialArticle } from "@/lib/blog-content";
import { getBlogMigrationEntry } from "@/lib/blog-migration";
import { getBlogPublication, isScheduledBlogSlug } from "@/lib/blog-publication";
import { getEditorialBlogPost } from "@/lib/editorial-blog";
import { getLegacyPage } from "@/lib/legacy-content";
import { previewCtrMetadata } from "@/lib/ctr-preview";
import { getSeoMetadata, isIndexingEnabled, productionDomain, toProductionUrl } from "@/lib/site-metadata";

function toProductionAssetUrl(value: string) {
  return toProductionUrl(value);
}

async function resolvePost(slug: string) {
  if (!isScheduledBlogSlug(slug)) return { editorialPost: getEditorialBlogPost(slug) };
  const { posts, interim } = await getBlogPublication();
  const editorialPost = posts.find((post) => post.slug === slug);
  if (!editorialPost && !getLegacyPage(`blog/${slug}`)) notFound();
  return { editorialPost, interim: interim?.slug === slug ? interim : undefined };
}

export async function getArticleMetadata(slug: string): Promise<Metadata> {
  const { editorialPost, interim } = await resolvePost(slug);
  if (editorialPost) {
    const finalUrl = `${productionDomain}/blog/${slug}`;
    return {
      title: editorialPost.metaTitle,
      description: editorialPost.metaDescription,
      robots: { index: isIndexingEnabled, follow: isIndexingEnabled },
      alternates: { canonical: finalUrl },
      openGraph: {
        title: editorialPost.ogTitle,
        description: editorialPost.ogDescription,
        url: finalUrl,
        type: "article",
        publishedTime: editorialPost.publishedAt,
        modifiedTime: editorialPost.modifiedAt,
        images: [{ url: toProductionAssetUrl(editorialPost.image), alt: editorialPost.imageAlt }],
      },
      twitter: {
        card: "summary_large_image",
        title: editorialPost.ogTitle,
        description: editorialPost.ogDescription,
        images: [toProductionAssetUrl(editorialPost.image)],
      },
    };
  }
  const page = getLegacyPage(`blog/${slug}`);

  if (!page) {
    return {};
  }

  const article = getBlogArchiveArticle(slug);
  const registryEntry = getBlogMigrationEntry(slug);
  const title = registryEntry?.yoastSeoTitle || article?.title || cleanBlogTitle(page);
  const description = registryEntry?.yoastMetaDescription || article?.excerpt || getBlogExcerpt(page, title);
  const seo = previewCtrMetadata && slug === "tmt-steel-bar-weight.html"
    ? {
        title: "TMT Steel Rod Weight Chart: 8–32 mm, 12 m & 40 ft | ARS",
        description: "Find 8mm, 10mm, 12mm and 16mm rod weights per metre, foot and piece. Compare 12 m and 40 ft bars, calculate total kg and download the ARS chart.",
      }
    : getSeoMetadata(`/blog/${slug}`);
  const resolvedTitle = seo?.title ?? title;
  const resolvedDescription = seo?.description ?? description;
  const image = registryEntry?.featuredImage?.url || article?.image;
  const imageAlt = registryEntry?.featuredImage?.alt || article?.imageAlt || title;
  const metadataImage = image ? toProductionAssetUrl(image) : undefined;

  const finalUrl = `${productionDomain}/blog/${slug}`;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    robots: {
      index: isIndexingEnabled,
      follow: isIndexingEnabled,
    },
    alternates: {
      canonical: finalUrl,
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: finalUrl,
      type: "article",
      modifiedTime: interim?.modifiedAt,
      images: metadataImage ? [{ url: metadataImage, alt: imageAlt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: metadataImage ? [metadataImage] : undefined,
    },
  };
}

export async function renderArticle(slug: string) {
  const { editorialPost, interim } = await resolvePost(slug);
  if (editorialPost) {
    return <BlogArticleTemplate article={toEditorialArticle(editorialPost)} editorialPost={editorialPost} />;
  }
  const page = getLegacyPage(`blog/${slug}`);

  if (!page) {
    notFound();
  }

  const article = getBlogArchiveArticle(slug);

  if (!article) {
    notFound();
  }

  return <BlogArticleTemplate page={page} article={article} interim={interim} />;
}
