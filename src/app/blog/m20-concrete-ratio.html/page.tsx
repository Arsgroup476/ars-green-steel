import { getArticleMetadata, renderArticle } from "../article-page";

const slug = "m20-concrete-ratio.html";

export function generateMetadata() {
  return getArticleMetadata(slug);
}

export default function ArticlePage() {
  return renderArticle(slug);
}
