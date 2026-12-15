# December 2026 blog release

The SEO team supplied five Word documents in `drive-download-20261215T160505Z-1-001.zip`. The approved scope covers the article copy, metadata and links between the article markers. Developer checklists and publication instructions stay outside the articles. The original migrated records remain available for comparison and for serving both existing URLs until their revisions are due.

## Schedule for review

| Staging date in India | Article path | Action | H2s | Tables | FAQs | Internal links | References |
|---|---|---|---:|---:|---:|---:|---:|
| 15 Dec | `/blog/tmt-full-form.html` | Revise the 1 Oct 2024 article | 7 | 1 | 4 | 8 | 4 |
| 15 Dec | `/blog/m20-concrete-ratio.html` | Publish new guide | 7 | 1 | 3 | 4 | 8 |
| 16 Dec | `/blog/m25-concrete-ratio.html` | Publish new guide | 6 | 3 | 3 | 4 | 10 |
| 17 Dec | `/blog/m30-concrete-ratio.html` | Publish new guide | 6 | 2 | 3 | 4 | 8 |
| 18 Dec | `/blog/concrete-mixing-ratio.html` | Revise the 8 Aug 2024 article | 7 | 1 | 3 | 6 | 9 |

The first two pieces share launch day to catch up the missed 14 December slot. Vercel previews show the entire series for review. Before the production merge, set `launchDay` in `src/lib/blog-publication.ts` to the actual launch date in India if it changes. A past launch date makes all elapsed releases eligible immediately. The next three releases follow on consecutive days at midnight IST. No daily deployments are needed.

The five dedicated routes, blog index and sitemap check the date on each request. Other blog routes keep their existing prebuilt pages. The original mixing guide adds a link at the end of its Mix Design Ratio section as each grade goes live. The full revision replaces that interim copy once all three are available. Both revisions retain their original publication dates and use the release date for visible updates, social metadata, BlogPosting and sitemap entries.

## Review evidence

- Compared rendered article text with the five source documents, including headings, tables, lists and FAQs. All 65 article links matched in source order, including PDF fragments. All 17 distinct internal destinations returned HTTP 200 locally.
- Verified one H1, title, description, canonical, Open Graph data, article dates, H2 destinations and exact agreement between 16 visible FAQ answers and FAQPage. Checked archive search, purchase and calculator links and three older articles.
- Simulated the instant before launch and midnight IST on each release day. New pages returned 404 until due. Checked listing visibility, sitemap uniqueness and modification dates, plus interim links and final replacement.
- Checked Chromium at 320, 390, 768, 1024 and 1440 CSS pixels, including keyboard interaction with the mobile article navigation. All eight tables fit their containers. No form was submitted.
- Local build, type checks, internal route checks and migration audit passed. Lint reported 14 existing warnings and no errors.

All five guides now use the supplied desktop and mobile banners, converted to WebP at their original dimensions. The M30 and general mixing guides use individual crop positions so the testing machine and mixer chute stay visible on narrower screens. The illustrations do not identify any particular ARS location. Production publication and verification remain pending.
