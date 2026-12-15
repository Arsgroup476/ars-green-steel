import { getArticleMetadata, renderArticle } from "../article-page";

const slug = "tmt-full-form.html";

export function generateMetadata() {
  return getArticleMetadata(slug);
}

export default function ArticlePage() {
  return renderArticle(slug);
}
