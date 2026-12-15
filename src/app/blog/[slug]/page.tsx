import { isScheduledBlogSlug } from "@/lib/blog-publication";
import { editorialBlogPosts } from "@/lib/editorial-blog";
import { getLegacyBlogPages } from "@/lib/legacy-content";
import { getArticleMetadata, renderArticle } from "../article-page";

export function generateStaticParams() {
  return [
    ...getLegacyBlogPages().map((page) => ({ slug: page.slug.replace(/^blog\//, "") })),
    ...editorialBlogPosts.map((post) => ({ slug: post.slug })),
  ].filter(({ slug }) => !isScheduledBlogSlug(slug));
}

type BlogParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: BlogParams) {
  return getArticleMetadata((await params).slug);
}

export default async function BlogPage({ params }: BlogParams) {
  return renderArticle((await params).slug);
}
