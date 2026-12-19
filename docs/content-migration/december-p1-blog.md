# December 2026 SEO audit · blog preview

**Staging only.** The branch `codex/december-p1-blog` starts from Baburao `6108395`, whose tree matches the verified ARS release `e87423e5`. The content source is `ARS_December_New_P1_Developer_Handoff.md`. Compare against the legacy extraction, the approved article records and the initial public HTML before release.

## Approval still needed

Keep the four technical articles in P1-01 through P1-03 and their incoming links in preview. Get ARS approval of the PCC comparison, the applicable IS 1786 edition and remaining grade claims, the meaning of the former 192.2 kg figure and length basis, and the slab example. Obtain the public source where available, reviewer and review date for each approved table or example. Add accurate credits before publication. No placeholder credits were added. Editorial changes on this review branch do not constitute technical sign-off. The release hold applies to the whole branch until a production release is authorised.

## Content checks

| Ticket | Preview path | Scope |
| --- | --- | --- |
| P1-01 | `/blog/difference-between-pcc-and-rcc.html` | Separate intro, takeaway and two-column comparison. Moved the existing comparison H2 and retained all eight anchors, seven other sections, CRS link and closing homepage link. |
| P1-02 | `/blog/difference-between-fe-500-tmt-grade-bar-and-fe-550d-tmt-grade-bar.html` | Replaced only the specified claims and both 585 references. Reattached the product link within the replacement opening. Kept the original image, Fe 500 text and product page. |
| P1-03 | `/blog/steel-bar-sizes.html` | Four weights now specify length. The 1.580 kg/m reference links to the existing nominal chart. |
| P1-03 | `/blog/steel-required-for-beams-columns-slabs-and-foundation.html` | Section 4 gives 1.2 m³. Section 2 retains the single 94.2 kg example and its warning. |
| P1-04 | `/blog/different-types-of-footings-in-construction.html` | New excerpt and takeaway. |
| P1-04 | `/blog/how-tmt-bars-are-transforming-rural-infrastructure-development.html` | New excerpt and takeaway, also used on all six related cards. |
| P1-04 | `/blog/what-makes-steel-bars-last-long-in-construction.html` | New excerpt and takeaway. Replaced the two unsupported service-life sentences. |

The three articles without section headings retain reading time and Start reading. The template already hid the empty contents list. It now also omits the zero count. The six revised summaries display in full, including at 360 px. All other cards retain the existing line limit.

## P1-05 contextual links

Each source links once to the destination immediately before the specified heading. No existing destination links needed skipping. These links are part of the same preview as their targets.

| Source | Destination |
| --- | --- |
| `/blog/tmt-bar-grades-fe-500-fe-500d-fe-550-fe-550d` | `/blog/difference-between-fe-500-tmt-grade-bar-and-fe-550d-tmt-grade-bar.html` |
| `/blog/how-to-choose-the-right-tmt-bar-grade` | `/blog/steel-bar-sizes.html` |
| `/blog/average-house-construction-cost-in-india-per-square-feet.html` | `/blog/steel-required-for-beams-columns-slabs-and-foundation.html` |
| `/blog/corrosion-resistant-tmt-bars.html` | `/blog/what-makes-steel-bars-last-long-in-construction.html` |

The following pages use the updated rural infrastructure card. Their article bodies remain unchanged.

- `/blog/check-out-why-ars-is-the-leading-steel-manufacturing-company-in-tamil-nadu.html`
- `/blog/chennai-tmt-bars-make-an-impact-in-the-future.html`
- `/blog/effects-of-gst-on-the-steel-industries-in-india.html`
- `/blog/future-of-tmt-steel-bar-construction-industry-india.html`
- `/blog/latest-steel-regulations-tmt-bar-manufacturers.html`
- `/blog/factors-affecting-tmt-bar-price`

## P1-06 archive

The server reads the requested page and uses the current published order, with a slug tie-breaker for equal dates and titles. It removes duplicate slugs before pagination. The library displays up to 12 articles per page. Three featured cards appear separately on page one. The first Load more link appends 12 cards per click with JavaScript. Standard links allow navigation without it. Filters and search cover the entire library.

The title is “TMT Steel and Construction Guides | ARS Green Steel”. The H1 remains unchanged. The first page uses `/blog`, and each numbered page has its own production canonical and collection URL. Staging must remain noindex. Check production indexing separately after approval.

## Local verification

- Following only next links in the initial HTML yielded eight pages of 12 and one of three, covering the 99 unique article URLs in the sitemap exactly once. The generator retained the 158 previous URLs and added `/blog` once. The redirect from `?page=1` returned 308. Zero, invalid, duplicate and out-of-range values returned 404.
- Checked the seven edited articles, four link sources and six related-card pages at 360, 820 and 1440 px. Compared headings, images, metadata, structured data and existing links with the public baseline. Checked keyboard navigation, all eight comparison anchors, responsive table width, search, topic filters, reset and successive batches. No test leads or external tracking requests were sent.
- Build, TypeScript, target lint, 175 routes, 278 assets, 94 migration records and 13 offline enquiry and analytics checks passed. Project lint has 14 pre-existing warnings outside this change.
- R1 and R2 remain on hold. The W1–W5 corrections, 12 mm labels, prices, automatic date, calculators, forms, integrations and tracking remain unchanged. SEO owns Search Console and recrawling.
