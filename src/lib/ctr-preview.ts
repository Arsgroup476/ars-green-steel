// SEO will approve the two metadata tests separately after the baseline review.
export const previewCtrMetadata = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
