# FAQ structured data for 23 pages

**Staging only.** Branch `codex/faq-schema-23` starts at Baburao `19841a3`, which matches the file tree of ARS production `664a1378` after PR #24. The read-only production audit on 19 December 2026 found 49 pages with visible FAQs. The existing 26 pages published 126 matching questions and answers. The other 23 pages displayed 146 pairs without FAQPage markup.

## Implementation

- Fifteen pages use their existing data for the visible accordion and a separate JSON-LD script. Metro opts in explicitly. Other project routes and pages with an existing FAQ graph retain their previous schema.
- Eight editorial guides use their original HTML. Only H3 entries in a section titled FAQs or Frequently asked questions are included, stopping at the next H2. Inline emphasis, links and multi-paragraph answers retain their readable text. Structured article data and the weight guide have priority over HTML extraction.
- Keep the output to one FAQPage per page. If editorial markup changes, compare the rendered answers again, especially the split heading on the ductility article and multi-paragraph answers in the manufacturing guide.
- No shared answer text was substituted for similar questions on different pages. Existing copy, slugs, metadata, internal links and forms are unchanged. R1 and R2 stay on hold.

## Scope

| Production path | New question and answer pairs |
| --- | ---: |
| `/ars-binders` | 7 |
| `/bridges-projects-tmt-steel-bars` | 6 |
| `/embodied-carbon` | 5 |
| `/institutions-projects-tmt-steel-bars` | 5 |
| `/our-quality` | 5 |
| `/products` | 6 |
| `/metro-projects-tmt-steel-bars` | 2 |
| `/product-550d` | 7 |
| `/product-crs-550d` | 7 |
| `/steel-distributors-dealers` | 3 |
| `/sgbc` | 5 |
| `/tmt-steel-bar-guide-homeowners` | 5 |
| `/tmt-steel-bar-guide-engineers-architects` | 5 |
| `/tmt-steel-bar-guide-civil-contractors` | 8 |
| `/ars-green-steel` | 5 |
| `/blog/factors-to-consider-when-buying-tmt-bars` | 4 |
| `/blog/how-to-choose-the-right-tmt-bar-grade` | 4 |
| `/blog/why-ductility-matters-in-tmt-steel` | 4 |
| `/blog/how-tmt-steel-is-tested-during-manufacturing` | 4 |
| `/blog/tmt-bar-grades-fe-500-fe-500d-fe-550-fe-550d` | 12 |
| `/blog/tmt-bar-manufacturing-process` | 12 |
| `/blog/factors-affecting-tmt-bar-price` | 13 |
| `/blog/how-to-check-tmt-bar-quality-before-buying` | 12 |
| **Total** | **146** |

## Verification

The local production build, TypeScript, 175 routes, 278 local assets, the 94-record migration audit and 13 offline contact and analytics checks passed. Lint reported 14 existing warnings and zero errors.

1. Compare the sitemap and each initial HTML response with the production baseline. The sitemap still lists 159 URLs. Verify no FAQPage on the other 110 URLs, one per FAQ page and no change to the other structured data.
2. Check question order, Question.name and acceptedAnswer.text against the rendered FAQ content. Ignore only display whitespace and decorative disclosure controls. Check the visible page copy, headings, links, images, controls, metadata and canonicals separately.
3. At 360, 820 and 1440 px, expand the accordions and read the inline FAQ sections. All 147 local page and viewport checks passed. All 272 pairs matched, including the 126 previously marked up. No test leads were submitted.
4. All 23 new FAQ snippets passed the Schema.org validator with zero errors and zero warnings. Only public FAQ content was checked.
5. On Vercel, repeat these checks, confirm noindex and verify that the 23 new scripts match the snippets checked in the Schema.org validator. Leave production untouched until separately authorised.
