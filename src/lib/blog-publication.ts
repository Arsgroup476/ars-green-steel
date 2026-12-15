import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import mixing from "@/data/concrete-mixing-ratio-post.json";
import m20 from "@/data/m20-concrete-ratio-post.json";
import m25 from "@/data/m25-concrete-ratio-post.json";
import m30 from "@/data/m30-concrete-ratio-post.json";
import tmt from "@/data/tmt-full-form-post.json";
import type { EditorialBlogPost } from "@/lib/editorial-blog";
import { getBlogMigrationEntry } from "@/lib/blog-migration";

// Align this with the actual launch day in India before the production merge.
// Two opening posts catch up the missed slot without backdating either article.
const launchDay = "2026-12-15";

type Guide = Pick<EditorialBlogPost,
  "slug" | "title" | "metaTitle" | "metaDescription" | "readTime" | "quickTakeaway" |
  "image" | "mobileImage" | "imageAlt" | "heroPosition"
> & {
  category: string;
  heroSummary: string;
  content: string[];
  closing?: string[];
  faq: { heading: string; items: NonNullable<EditorialBlogPost["faqs"]> };
};

const schedule: { source: Guide; day: number; original?: string }[] = [
  { source: tmt, day: 0, original: "2024-10-01" },
  { source: m20, day: 0 },
  { source: m25, day: 1 },
  { source: m30, day: 2 },
  { source: mixing, day: 3, original: "2024-08-08" },
];

export function isScheduledBlogSlug(slug: string) {
  return schedule.some(({ source }) => source.slug === slug);
}

// Keep the old mixing guide intact until every grade-specific destination exists.
const gradeLinks = [
  [m20.slug, "Read the", "M20 concrete ratio and quantity guide"],
  [m25.slug, "For material quantities, delivery checks and reinforcement details, see our", "M25 concrete mix design guide"],
  [m30.slug, "For a worked strength calculation and trial mix checks, read our", "M30 concrete mix design guide"],
];

function interimMixingGuide(posts: EditorialBlogPost[]) {
  if (posts.some((post) => post.slug === mixing.slug)) return;
  const links = gradeLinks.filter(([slug]) => posts.some((post) => post.slug === slug));
  const original = getBlogMigrationEntry(mixing.slug);
  if (!links.length || !original) return;

  const html = links.map(([slug, prefix, label]) => {
    const href = `/blog/${slug}`;
    return `<p>${prefix} <a href="${href}">${label}</a>.</p>`;
  }).join("\n");
  const nextSection = "<h2>4.High-Strength Mixes</h2>";
  return {
    slug: mixing.slug,
    bodyHtml: original.fullContentHtml.replace(nextSection, `${html}\n${nextSection}`),
    modifiedAt: posts[0].modifiedAt,
  };
}

// The article, metadata, archive and sitemap share the same request-time clock.
// Only Vercel previews expose the complete series before its release dates.
export const getBlogPublication = cache(async () => {
  await connection();
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const preview = process.env.VERCEL_ENV === "preview";
  const posts: EditorialBlogPost[] = [];

  for (const { source, day, original } of schedule) {
    const date = new Date(launchDay);
    date.setUTCDate(date.getUTCDate() + day);
    const release = date.toISOString().slice(0, 10);
    if (!preview && release > today) continue;

    const { content, faq, closing, ...details } = source;
    const bodyHtml = [
      ...content,
      `<h2>${faq.heading}</h2>`,
      ...faq.items.map(({ question, answerHtml }) => `<h3>${question}</h3><p>${answerHtml}</p>`),
      ...(closing ?? []),
    ].join("\n");

    posts.unshift({
      ...details,
      category: source.category === "TMT products" ? source.category : "Construction knowledge",
      publishedAt: original ?? release,
      modifiedAt: release,
      ogTitle: source.metaTitle,
      ogDescription: source.metaDescription,
      guideLabel: "Sections",
      guideFromH2: true,
      faqs: faq.items,
      bodyHtml,
    });
  }

  return { posts, interim: interimMixingGuide(posts) };
});
