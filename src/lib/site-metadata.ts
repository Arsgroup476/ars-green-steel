import type { Metadata } from "next";
import pageMetadata from "@/data/seo-metadata.json";
import blogMetadata from "@/data/seo-blog-metadata.json";
import { dealerLocatorEnabled } from "@/lib/dealer-network";

export const productionDomain = "https://arsgroup.in";
export const defaultSocialImage = "/ars-assets/ARS-green-bg.png";

const indexingSetting =
  process.env.NEXT_PUBLIC_INDEXING_ENABLED?.trim().toLowerCase();

/**
 * An explicit flag always wins. Hostinger does not currently expose its saved
 * public variables during Next.js compilation, so its non-Vercel production
 * build falls back to indexable. Vercel previews and local development remain
 * noindex unless they are deliberately opted in.
 */
export const isIndexingEnabled = indexingSetting
  ? indexingSetting === "true"
  : process.env.NODE_ENV === "production" && process.env.VERCEL !== "1";

export function toProductionUrl(path: string) {
  return path.startsWith("http") ? path : `${productionDomain}${path}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
};

type SeoMetadataEntry = {
  path: string;
  title: string;
  description: string;
  focusKeyword: string;
};

const pageSeoMetadata = pageMetadata as SeoMetadataEntry[];
const blogSeoMetadata = blogMetadata as SeoMetadataEntry[];

export function getSeoMetadata(path: string) {
  const entry = [...pageSeoMetadata, ...blogSeoMetadata].find((entry) => entry.path === path);
  if (entry && path === "/our-network" && !dealerLocatorEnabled) {
    return {
      ...entry,
      description: "Contact ARS sales for help finding an authorised TMT steel dealer in South India. Share your city or PIN code to check local availability and request a quote.",
    };
  }
  return entry;
}

/**
 * Shared metadata for public pages. Canonicals and social URLs always identify
 * the intended production URL; preview environments remain noindex, nofollow.
 */
export function createPageMetadata({
  title,
  description,
  path,
  image = defaultSocialImage,
  type = "website",
}: PageMetadataInput): Metadata {
  const seo = getSeoMetadata(path);
  const resolvedTitle = seo?.title ?? title;
  const resolvedDescription = seo?.description ?? description;
  const url = toProductionUrl(path);
  const socialImage = toProductionUrl(image);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    robots: {
      index: isIndexingEnabled,
      follow: isIndexingEnabled,
    },
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: "ARS Green Steel",
      type,
      images: [{ url: socialImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [socialImage],
    },
  };
}
