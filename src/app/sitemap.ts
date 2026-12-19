import type { MetadataRoute } from "next";
import { getBlogMigrationRegistry } from "@/lib/blog-migration";
import { getBlogPublication } from "@/lib/blog-publication";
import { editorialBlogPosts } from "@/lib/editorial-blog";
import { getLegacyTopLevelPages } from "@/lib/legacy-content";
import { productionDomain } from "@/lib/site-metadata";
import { cityServiceAreaPaths } from "@/data/city-service-areas";

const staticRoutes = [
  "",
  "/about-us",
  "/ars-binders",
  "/become-a-steel-distributor",
  "/blog",
  "/bridges-projects-tmt-steel-bars",
  "/clients",
  "/contact",
  "/embodied-carbon",
  "/green-steel",
  "/green-certifications",
  "/industries",
  "/institutions-projects-tmt-steel-bars",
  "/manufacturing",
  "/news-press-releases",
  "/our-quality",
  "/our-team",
  "/vision-mission",
  "/privacy-policy",
  "/products",
  "/metro-projects-tmt-steel-bars",
  "/our-certification",
  "/our-network",
  "/product-550d",
  "/product-550-sm-plus",
  "/product-crs-550d",
  "/steel-distributors-dealers",
  "/8-mm-steel-rod",
  "/10-mm-steel-rod",
  "/12-mm-steel-rod",
  "/16-mm-steel-rod",
  "/20-mm-steel-rod",
  "/25-mm-steel-rod",
  "/32-mm-steel-rod",
  "/projects",
  "/request-quote",
  "/service-areas",
  "/sgbc",
  "/services",
  "/steel-testing",
  "/tmt-steel-price-today",
  "/tmt-steel-calculator",
  "/terms-of-use",
  "/tv-commercials",
];

// Redirect destinations are the canonical pages; legacy redirect URLs must not
// be advertised to search engines in the sitemap.
const excludedRoutes = new Set(["/blog.html"]);

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const seen = new Set<string>();
  const { posts, interim } = await getBlogPublication();
  const articles = [...posts, ...editorialBlogPosts];

  const approvedBlogRoutes = getBlogMigrationRegistry()
    .filter((entry) => entry.migrationStatus === "Migrated — approved")
    .map((entry) => new URL(entry.finalUrl).pathname);

  return [
    ...staticRoutes,
    ...cityServiceAreaPaths,
    ...getLegacyTopLevelPages().map((page) => page.path),
    ...approvedBlogRoutes,
    ...articles.map((post) => `/blog/${post.slug}`),
  ]
    .filter((route) => {
      const normalized = route || "/";
      if (excludedRoutes.has(normalized)) return false;
      if (seen.has(normalized)) return false;
      seen.add(normalized);
      return true;
    })
    .map((route) => {
      const post = articles.find((item) => route === `/blog/${item.slug}`);
      const lastModified = interim && route === `/blog/${interim.slug}`
        ? interim.modifiedAt
        : post?.modifiedAt ?? post?.publishedAt;
      return {
        url: `${productionDomain}${route === "/" ? "" : route}`,
        changeFrequency: route.includes("/blog/") ? "monthly" as const : "weekly" as const,
        priority: route === "/" ? 1 : route.includes("/blog/") ? 0.55 : 0.75,
        ...(lastModified ? { lastModified } : {}),
      };
    });
}
