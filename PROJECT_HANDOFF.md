# ARS Green Steel Project Handoff

Read this file first when continuing the ARS content migration in a new chat.

## P1-CTR preview, 22 December 2026

[Five CTR tickets](docs/content-migration/p1-ctr-preview.md) are separate from the approved price recovery release. Keep the metadata tests in preview, the CSV disabled for undated selections, the automatic date unchanged and R1 and R2 on hold. Verify approval of the redrawn chart or obtain the original before publication.

## Price page release, 22 December 2026

[NEW-01 to NEW-03](docs/content-migration/steel-price-today-restoration.md#december-price-preview) cover seven mobile rows, three internal links and an independent Tamil Nadu grade comparison. The tables and their anchor remain visible. The selector needs verified effective dates for both grades and stays hidden until they are supplied. Keep the automatic date unchanged. Released via ARS PR #26 as `64190fd`. All four pages passed live verification. R1 and R2 remain on hold.

## FAQ schema staging review, 19 December 2026

[23 pages with 146 existing FAQ pairs](docs/content-migration/faq-schema-23.md) now publish FAQPage on the preview branch. Check all 49 pages against the live text before release. Production remains at ARS `664a1378` from the approved December P1 blog release. R1 and R2 remain on hold.

## December P1 blog changes in preview

[Review P1-01 through P1-06](docs/content-migration/december-p1-blog.md) before release. ARS technical approval, sources, reviewer and dates remain outstanding for the four technical articles. Keep their incoming links with the corresponding articles. This branch has no production approval. R1 and R2 remain on hold.

## Steel weights, Phase 1 staging

[W1–W5 review](docs/content-migration/steel-weight-phase-one.md) covers the three weight guides and two product pages. The 12 mm product stats remain at 0.890 kg/m. Keep R1 and R2 on hold pending verified pricing records. Production requires separate approval.

## Enquiry consent release, 16 December 2026

All six sales forms passed the [staging checks](docs/enquiry-delivery.md#staging-checks-on-16-december). ARS approved deployment. Migration 002 and the four worksheet headers are in place. Preserve the new columns on rollback. Follow the [release checklist](docs/enquiry-delivery.md#release-checklist) to verify live delivery.

## Five December blog posts in staging, 15 December 2026

The [December blog release plan](docs/content-migration/december-2026-blog-import.md) covers two revisions and three new guides. Vercel previews show all five. Production approval is pending. Before merging to ARS, align `launchDay` in `src/lib/blog-publication.ts` with the actual release date in India and recheck the calendar.

## Dealer Locator restoration for staging, 14 December 2026

The [restoration review](docs/content-migration/implemented-pages-audit.md#dealer-locator-restoration) covers the directory, navigation, city FAQs and metadata. This branch restores the pre-pause implementation at `/our-network` and removes the temporary switch. The 12 December switch instructions apply only to the earlier release. All 1,566 source records remain unchanged. Review the Vercel preview before approving any production release. Production still uses the sales assistance page.

## Certificate renewals approved, 12 December 2026

The [certificate update](docs/content-migration/certifications/implementation-qa-report.md#renewals-and-temporary-griha-withdrawal) replaces the TMT and ISO 45001 files and adds the separate Billet renewal effective 1 January 2027. Keep the FY 2024–25 report intact. Restore GRIHA claims and downloads only from a renewed certificate supplied by ARS.

## Dealer Network release approved, 12 December 2026

The [temporary dealer assistance change](docs/content-migration/implemented-pages-audit.md#dealer-network) keeps `/our-network` available for sales and quotes. Set `dealerLocatorEnabled` in `src/lib/dealer-network.ts` to `true` and rebuild to restore search. Keep the internal verification note off the page in both views.

## Tracking release, 2026-12-07

- ARS approved publication after reviewing [Vercel Preview df16f6c](https://ars-green-steel-hch3kn1dl-baburaos-projects-1c568830.vercel.app/tmt-steel-price-today). Shared Google events target GA4 explicitly and give GTM one trigger per action. Meta uses explicit PageView and Lead events with automatic detection disabled.
- [Tracking checks](docs/tracking-verification.md) cover both script orders, all six forms and isolated provider tests. Confirm the ARS rebase commit in Hostinger and check production delivery separately. No change to provider credentials, form payloads or database settings.

## Steel price performance release, 2026-12-07

- ARS approved production publication on 7 December after reviewing [Vercel Preview f7fe94e](https://ars-green-steel-eei14adb2-baburaos-projects-1c568830.vercel.app/tmt-steel-price-today). The price page prioritizes the matching hero image and uses static sections. Breadcrumb destinations and links on this page load when followed. See the [measurements and regression checks](docs/content-migration/steel-price-today-restoration.md#local-verification-completed).
- All six forms passed local tests with an isolated database and simulated Salesforce, Sheets and Meta deliveries. Browser checks covered GA4, Tag Manager and Meta event queues. Live provider receipt and a public PageSpeed score require separate verification.

## Steel price accessibility release, 2026-12-07

- ARS approved production publication on 7 December after reviewing [Vercel Preview c2e17a3](https://ars-green-steel-bcmlml6gx-baburaos-projects-1c568830.vercel.app/tmt-steel-price-today). The [price page checks](docs/content-migration/steel-price-today-restoration.md#local-verification-completed) cover the darker “01” marker, product grade link names and shared logo link.

## SEO T02 steel price page release, 2026-12-05

- Only the three numbered paragraphs under “What should builders know about TMT steel price today?” changed on `/tmt-steel-price-today`. See the [migration record and preview checks](docs/content-migration/steel-price-today-restoration.md).
- ARS approved production publication on 5 December after the [Vercel preview](https://ars-green-steel-ihqfrkpyh-baburaos-projects-1c568830.vercel.app/tmt-steel-price-today) passed. Track T02 separately from the earlier pricing summary and blog link corrections.

## WhatsApp chatbot destination, 2026-12-05

- The shared WhatsApp button opens the ARS chatbot at `+91 93840 40550` with the existing project-support greeting and `whatsapp_click` tracking.
- The production build, TypeScript, targeted lint, and route checks passed. The button rendered with the correct destination at 1440, 820, and 390 px. WhatsApp redirected the click-to-chat URL to the supplied number. ARS can confirm the bot response by sending the greeting.

## 12 mm rod weight correction — COR01, 2026-10-21

- The SEO team's Revision 3 authorizes only a calculation-text correction beneath the existing chart on `/blog/12mm-rod-weight-chart.html`. The exact two replacement paragraphs are now in the blog migration registry, with an approved editorial-improvement record. The original legacy extraction remains unchanged.
- The corrected text uses `kg/m`, distinguishes the table's `0.888 kg/m` from the formula's rounded `0.889 kg/m`, calculates `0.888 × 12 = 10.656 kg`, and removes the generalized `±7%` claim. The article's title, metadata, H1, table, route, canonical, links, design, and other content are outside this change. Earlier Revision 2 SEO requests remain paused.
- Verification and publication status are tracked in [the COR01 record](docs/content-migration/12mm-rod-weight-correction.md). Do not call it live until Hostinger reaches **Completed / Current** and the public article is checked.

## Client logo refresh — 2026-09-28

- The updated client folder contains 15 numbered PNGs plus four existing WebP logos, for 19 clients total. The four existing logos match the site assets exactly.
- Five previously shown marks were replaced with the newly supplied versions, ten clients were added, and the four existing-only clients were retained. The shared `src/data/client-logos.ts` list updates both the homepage marquee and `/clients` page.
- New marks were cropped only to remove surrounding white space and saved as WebP. The homepage marquee duration was adjusted for the larger set. Desktop and mobile visual checks, lint, TypeScript, and production build passed locally. Hostinger deployment requires its separate repository sync and deployment workflow.

## Blog archive featured guides — 2026-09-28

- The `/blog` archive's former “Latest knowledge” section is now “Featured guides”, featuring the new TMT grades, quality-before-buying, and price-factors articles. The manufacturing article remains in the full Article Library. No article body copy, URL, metadata, or migrated blog content changed in this selection update.

## Four SEO blog posts — live check, 2026-09-28

- Commit `ada8356` was pushed to primary `main`. All four new article URLs were then opened successfully on `arsgroup.in`: [quality before buying](https://arsgroup.in/blog/how-to-check-tmt-bar-quality-before-buying), [price factors](https://arsgroup.in/blog/factors-affecting-tmt-bar-price), [manufacturing process](https://arsgroup.in/blog/tmt-bar-manufacturing-process), and [TMT grades](https://arsgroup.in/blog/tmt-bar-grades-fe-500-fe-500d-fe-550-fe-550d). The exact Hostinger deployment timestamp and production-fork commit were not checked in that verification.
- The shared blog hero's left overlay was darkened slightly for title readability across all posts. The 88 migrated blog URLs and their content remain preserved.
- See the four linked records in `docs/content-migration/README.md` for source parity and outstanding post-publication reviews. A live page does not itself confirm Search Console indexing, technical-claim approval, or a recorded publication timestamp.

## Careers applications — live on Hostinger, 2026-09-24

- The user chose a `Careers` tab in the existing Google spreadsheet and PDF storage in `arsgroupm@gmail.com` My Drive. The earlier email-delivery proposal has been replaced. `carrier@arsgroup.in` is the corrected ARS email address, but the Careers form does not send email.
- Feature commit `323f02b` includes the three current role-and-region listings, application form, and server-only Sheets and Drive endpoint. Commit `907f1e7` fixed the production origin check behind Hostinger's proxy. Both commits are on primary and production-fork `main`; Hostinger showed `907f1e7` as **Completed / Current**. Public submissions are enabled.
- Careers data goes only to the `Careers` tab in the existing spreadsheet and the app-created `ARS carriers` Drive folder under the narrow `drive.file` OAuth grant. The Careers route does not call Salesforce, Resend, or SMTP. Existing customer enquiry routes continue their separate Salesforce and Google Sheets flow.
- The form accepts one valid PDF résumé per application, up to 5 MiB; the complete request is capped at 6 MiB. There is no application-count limit in website code. Monitor available Drive storage and verify access for any additional intended résumé reviewers.
- Local lint, route/asset QA, and production build passed. A local synthetic application tested Sheets/Drive, retry deduplication, and invalid-opening validation. A live synthetic application returned HTTP 201 and reached Sheets/Drive; its row was removed and its PDF moved to Drive trash. The user independently confirmed a successful live submission, spreadsheet entry, and working Drive link. See `docs/careers-applications-setup.md` for operating and recovery steps.

## Client corrections — 2026-09-23

- The Clients page uses all nine newly supplied client logos. Optimized high-resolution versions are shared with the homepage through `src/data/client-logos.ts`; the page is indexed in the sitemap.
- The dealer list remains hidden until a query or state/city choice is made. The requested Quality wording and Binders brochure link are in place.
- The Steel Price Today selection has a name, phone, quantity, and inline kg/tonnes selector. Its new endpoint follows the existing Salesforce-then-Google-Sheets delivery pattern, without changing the other form endpoints.
- Lint, route/asset checks, the production build, and desktop/mobile visual checks passed. Hostinger remains a separate deployment from the primary Git repository.

## Mobile Core Web Vitals implementation — committed 2026-09-20

- Commit `e2a5014` — **Optimize mobile Core Web Vitals delivery** — is on Baburao `main` and has been pushed to `baburao/ars-green-steel-redesign`.
- This commit is included in the current Hostinger production history through `907f1e7`. A separate recorded post-release mobile performance and CDN verification is still outstanding.
- The implementation adds 88 mobile WebP blog hero variants plus 34 mobile/desktop WebP variants for shared corporate, product, rod-size, dealer, quality, and sustainability heroes.
- `ResponsiveHeroImage` provides breakpoint-aware above-the-fold image delivery without re-enabling the Next.js runtime image optimizer. The shared blog template now covers all 88 migrated article routes.
- The shared interior hero and ARS Green Steel hero no longer load their large desktop hero videos below the 768 px breakpoint. Dealer-locator filtering now uses deferred values so typing and filter controls remain responsive while the 1,566-record list is recalculated.
- Verification passed before commit: targeted ESLint, TypeScript, `npm run qa:routes` (160 routes and 229 local assets), `npm run audit:blog-migration` (88 routes and zero parity issues), `npm run build` (180 pages), `git diff --check`, and browser QA at 390 px and 1440 px with no horizontal overflow, Next.js error overlay, or console errors.
- The SEO workbook contains four sheets and exposes 46 unique example/representative affected URLs. The SEO team still needs to supply the unlisted affected URLs: 73 remaining LCP URLs and 11 remaining INP examples, together with first-detected dates, current 75th-percentile values, and URL-level versus origin-level CrUX classification.
- After production verification, ask the SEO team to start Search Console validation. Field-data improvement is not immediate and must be monitored over the subsequent CrUX/Search Console reporting window.

## Prior production release — 2026-09-17

- Production commit `0dd5964` — **Fix blog section navigation** — was pushed to Baburao `main`, synced to Srikanth's production fork, deployed by Hostinger, and verified live after the CDN cache was cleared.
- Shared blog “On this page” links now work on desktop and mobile, scroll to matching headings, and preserve direct fragment URLs.
- The homepage Knowledge Center card “How Green Steel is Produced” now opens the intended migrated blog article instead of the ARS Green Steel landing page.
- Commit `a4b14da` — **Improve mobile lead form experience** — is included in the deployed history.
- No further production test submission is required for this release.

## Salesforce production lead delivery — verified 2026-09-17

- Commit `609e901` — **Add Salesforce UAT lead delivery** — is included in the current Hostinger production deployment. The five server-owned lead endpoints deliver validated enquiries to Salesforce and Google Sheets.
- Sandbox UAT passed on 2026-09-16. Separate production credentials were subsequently entered directly in Hostinger; their values must never be written into source, documentation, Git, logs, browser code, or chat.
- Live production enquiries reach the Thank You page and Google Sheets, and the Salesforce team confirmed that the corresponding enquiries are present in the Salesforce production dashboard.
- Delivery order remains Salesforce first, then Google Sheets. Visitor success requires both destinations.
- No Salesforce external ID is required for production operation. It remains an optional future duplicate/retry safeguard.
- Do not conduct another production test form submission unless the user explicitly approves that exact submission immediately before it is sent.

## Workbook-backed calculator update — deployed in current production history

- Commit `ff74ff0` — **Update workbook-backed TMT calculator pricing** — is included in the current Hostinger production history.
- The approved source workbook is `Price - Formula workbook (Regionwise Vs Dia Vs Product) - New.xlsx`. It now drives supported 550 D and CRS pricing for Tamil Nadu, Andhra Pradesh, Kerala, and Karnataka across 8, 10, 12, 16, 20, 25, and 32 mm.
- `/tmt-steel-calculator` supports workbook-faithful rods, bundles, and weight-in-kg inputs. Its detailed results show rods, full bundles, loose rods, calculated weight, GST-inclusive rate/kg, and GST-inclusive total.
- The shared rate data also updates `/tmt-steel-price-today` without redesigning that page. Prices unavailable for an unsupported selection are deliberately withheld rather than presented as a valid zero-value quote.
- The workbook terms now cover GST-inclusive pricing, 12 m pieces, BIS tolerances, and delivery/transport/loading/unloading exclusions. City/town remains optional quote context only and does not change the state-level rate.
- Validation passed: all 56 supported state × product × diameter rate combinations matched the workbook formula; `npm run build` and `git diff --check` passed. A source-level responsive/accessibility review passed, including an accessible polite unavailable-price status. A normal browser rendering review remains recommended before Hostinger release.
- Future price or formula changes still require a newer approved workbook and a controlled release.

## Prior Hostinger release — 2026-09-01

- Production is confirmed on Hostinger from `main` at commit `724ae550b2cb5242efc0b575ace17e4d5fbdc386` (`724ae55`) — **Add leadership, brochure, and media updates**.
- `/our-team` now uses the approved portrait-led Core Team hierarchy: equal MD and ED entries, smaller centred supporting profiles, a red divider, and name/designation text outside the portrait surface. The two original leadership biographies are no longer clipped.
- `/download-product-brochure` is a public brochure library with ARS 550D, CRS 550D English, CRS 550D Tamil, and the ARS Corporate Booklet. Each available brochure has a direct download action and matching product/corporate logo.
- `/press-media` now contains the supplied product-film links and published press-coverage links. The ARS 550D product page download actions now point to its available brochure.
- `/price-calculator` then presented only Total Steel and Indicative Cost; it was later superseded by the workbook-backed calculator update now included in the current Hostinger production history.
- Production checks confirmed the above public routes after the Hostinger deployment completed.
- Intentionally pending client inputs: approved Quality-page technical claims, an approved Binders brochure, and a verified complete client-logo set/list for the Clients page. Do not infer or publish any of these without those inputs.

## Homepage mobile performance and redirect update — 2026-08-27

- `/about.html` now has a one-hop permanent redirect to `/about-us`; verify the 308 response after deployment.
- The homepage mobile hero now serves a 53 KB WebP still image instead of loading the 18 MB autoplay desktop video. Desktop continues to use the approved video.
- The homepage is statically prerendered and reports an internal Next.js cache hit. Cloudflare reports the response as dynamic, so further TTFB improvement requires a Hostinger/Cloudflare cache-policy review rather than an application-level cache override.
- GTM, Google Ads, Meta, and other third-party tag configuration remain unchanged pending SEO-team direction.

## Latest performance update — 2026-08-27

- Resolved a calculator hydration mismatch caused by rendering a date at build time and again in the browser. The calculator now uses stable indicative-copy text instead.
- Added responsive WebP hero delivery for `/tmt-steel-price-today` and `/tmt-steel-calculator`, preserving the original JPGs only as compatibility fallbacks.
- Production build and local route checks passed with no console errors on either affected page.
- GTM and Google Ads changes remain intentionally on hold pending SEO-team review.

## Latest operational update — 2026-08-23

- Commit `f777cd2` added Meta Conversions API `Lead` tracking for all five enquiry endpoints and matching browser-side events. Meta Test Events confirmed browser/server deduplication with a shared event ID.
- The Meta CAPI test-event code was removed from Hostinger after validation. Keep it unset for normal production measurement.
- Do not store CAPI access tokens in source, Markdown files, chat, browser-visible code, or public environment variables. Generate and install a replacement token through Hostinger before revoking the old token.
- Commit `c53948b` reordered `/products` so the Product Range section appears above Bar Sizes. The production build passed before the primary-branch push.

## Pending approved release — 2026-08-22

- Removed incomplete `Product` JSON-LD from the seven quote-led steel-size routes (`8`, `10`, `12`, `16`, `20`, `25`, and `32` mm) without changing their metadata, FAQ schema, visible content, CTAs, or indexability.
- Redesigned the shared `PhysicalChemicalPropertiesTable` with ARS navy, white, light-surface, steel-grey, and restrained-red styling; all supplied headings, fields, units, standards, values, grade names, and footnotes remain unchanged.
- Shared table coverage now includes `/product-550d`, `/product-crs-550d`, and both grade variants on `/tmt-steel-bar-guide-engineers-architects`.
- Production build and route/asset QA pass. Targeted component lint passes; full lint remains blocked by four pre-existing errors in calculator and steel-price files outside this release.
- Commit and primary-repository push are approved. Deployment, fork synchronization, live Rich Results testing, and Search Console validation remain separate actions requiring confirmation.

## Project location and current checkpoint

```txt
/Users/baburao/Documents/Codex/2026-05-30/hey-act-as-an-experienced-ui/ars-redesign
```

- Branch: `main`
- Latest verified code checkpoint before this documentation update: `907f1e7` — on Baburao `main` and Srikanth `main`
- Latest Hostinger production checkpoint: `907f1e7` — **Completed / Current**; Careers submission and storage verified
- Production preview alias: https://ars-green-steel.vercel.app/
- Latest commits:
  - `907f1e7 Fix careers form origin check behind Hostinger proxy`
  - `ad357b9 Record Careers release and test status`
  - `323f02b Add gated Careers applications with Sheets and Drive storage`
  - `e2a5014 Optimize mobile Core Web Vitals delivery`
  - `006d5ae Clarify steel price update date`
  - `de06d58 Improve Green Steel emissions comparison`
  - `3377b7c Redesign steel price today page`
  - `5a6e430 Redesign TMT steel bar weight guide`
  - `f910640 Add press media destination pages`
  - `0dd5964 Fix blog section navigation`
  - `a4b14da Improve mobile lead form experience`
  - `609e901 Add Salesforce UAT lead delivery`
  - `ff74ff0 Update workbook-backed TMT calculator pricing`
  - `ec65569 Refresh Home Owners guide`
  - `9c22607 Add Embodied Carbon page`
  - `712f33b Add SGBC sustainability page`
  - `c74f77d feat: integrate vision and mission into about page`
  - `a80f4da feat: establish shared SEO and content migration foundation`
  - `e446c80 Use local banners for migrated blog articles`
- `a7f8375 Complete approved blog migration`

## Latest release — 2026-08-07

## Latest release — 2026-08-08

- Commit: `871462f` — `Refresh solution page assets and content`.
- Production deployment: `dpl_4sYbBETKM1uS632v8SMm8ymMSaDt` — Ready.
- Refreshed solution-page copy, layouts, and local imagery for Road Projects, Bridges & Flyovers, Institutional Projects, Contractors, Engineers & Architects, Dealers & Distributors, and Home Owners.
- Added local solution imagery and approved Binders/CRS brochure assets where available.
- TypeScript, route/asset QA, and production build passed; 172 local assets and 154 routes were checked.

## Previous release — 2026-08-07

- Commit: `79a3438` — `Standardize FAQ presentation`
- Preview was verified Ready before promotion; production deployment is Ready.
- Added the shared `FaqList` component for consistent, keyboard-accessible FAQ disclosures.
- Converted the current FAQ sections that had page-specific accordion styling, including product, project, sustainability, calculator, quality, audience, dealer, and informational experiences.
- Standardized the visible product ordering as: ARS CRS 550D, ARS 550D, ARS BINDERS.
- Reverted the recently added homepage CTA layer, preserving the original homepage CTA/navigation behavior requested by the product team.
- Existing calculator editing, image inline-serving, Binders inclusion, and duplicate-footer fixes remain part of the released codebase.

## Deployment and SEO safety

- Testing alias: https://ars-green-steel.vercel.app/
- Production domain: `https://arsgroup.in` — active on Hostinger and indexable under the production indexing policy.
- Do not deploy, push, switch domains, or declare production-ready without explicit user approval.
- Preview/testing must remain `noindex, nofollow`.
- Production indexing is enabled by `NEXT_PUBLIC_INDEXING_ENABLED=true`; a non-Vercel production build also falls back to indexable because Hostinger may not expose its saved public flag during Next.js compilation.
- Vercel preview and local development remain `noindex, nofollow` by default. Set the explicit flag to `false` for any future non-Vercel staging build.
- Testing canonicals intentionally use the planned production domain while testing pages remain noindex.

## Current Release Completion

- Internal URL mapping release is complete: component/nav/CTA links now use canonical WordPress routes, 61 broken blog page links were repaired, and the redirected `/about` sitemap entry was removed.
- `next.config.ts` redirect sources remain unchanged for external legacy traffic.
- Metadata registry and original URL parity structure are live.
- Privacy Policy and Terms of Use use the shared LegalPage component and preserve approved legal copy.
- Dealer locator uses the latest region-wise workbook with 1,566 unique records.
- Public filter order is Search, States, Cities, Reset; city options depend on state selection.
- Dealer codes remain internal identifiers and are not displayed in public cards.
- Mobile navigation is viewport-anchored below the header while open.
- Duplicate React keys were removed from repeated Green Steel impact content.
- Release checks passed: TypeScript, npm run qa:routes, and npm run build.

## Completed work

### What Is Green Steel

- Implemented and approved for publishing at `/green-steel` from the controlling `Sustainability - What is Green Steel.docx` source.
- The source-led Banner, Green Steel Explained, Process, Why It Matters, Certifications, FAQs, and Final CTA are present in order. The page uses the shared interior-hero system, restrained ARS imagery, industrial iconography, and reduced-motion-safe transitions without altering locked copy.
- Page metadata, canonical, Open Graph/Twitter, preview-safe robots, sitemap inclusion, Sustainability navigation, internal links, responsive layouts, focus states, keyboard FAQ interaction, and overflow were reviewed.
- Follow-up evidence remains needed for source sustainability claims and the document-referenced Certifications table; these do not block the approved page publication. See `docs/content-migration/what-is-green-steel/qa-report.md`.

### Embodied Carbon

- Implemented the supplied authoritative `Sustainability  - Embodied Carbon.docx` as a new standalone public page at `/embodied-carbon`.
- Sustainability header/footer links now point to `/embodied-carbon`; the prior Green Steel embodied-carbon section and anchor were removed. `/ars-green-steel` was not changed. Sitemap includes the new route.
- The page preserves source order and publishable copy, including the emissions table, engineering comparison, calculation note, FAQs, and CTA labels. The comparison is semantic and readable without colour or motion.
- Missing citation, EPD, assessment-boundary, date, and underlying calculation evidence are explicitly recorded; no new evidence, asset, certificate, or download was created. See `docs/content-migration/embodied-carbon/implementation-qa-report.md`.

### Blog preservation migration

- 94 WordPress source records are registered.
- 88 migrated blog routes are approved with local featured banner assets.
- Six retired routes remain approved one-hop redirects; do not create pages for them.
- Audit baseline: 94 source posts, 88 routes, six redirects, zero unresolved content or SEO parity issues.
- The `/blog` archive and article template use registry-backed local banner images for visible images, Open Graph/Twitter, and Article schema.
- Do not change XML-backed blog titles, descriptions, canonicals, or approval status without a documented parity review.

### Shared migration foundation

- Reusable metadata helper: `src/lib/site-metadata.ts`.
- Site-wide production canonical, Open Graph, Twitter, default social image, and preview-safe robots handling are in place.
- `src/app/robots.ts` is the only robots.txt source. It allows crawling in every environment so preview crawlers can read `noindex`, and references the sitemap only when production indexing is explicitly enabled.
- `src/app/sitemap.ts` uses production URLs, includes 88 approved blog records, and excludes the six redirects.
- The home Green Steel logo points to its available local asset.
- Missing ARS leaflet actions are disabled rather than linking to a missing PDF.
- Internal route/local-asset validation: `scripts/check-internal-routes.mjs`.

### Vision & Mission

- Implemented as a standalone public page at `/vision-mission` from the supplied authoritative `ABout - Vision & Mission.docx`.
- Header and footer About navigation now point to `/vision-mission`; `/about#vision` content was removed to prevent conflicting duplicate copy. Sitemap includes the new route.
- All publishable source sections are implemented in source order: banner, purpose, vision, mission, values, ARS Promise, and closing CTA. Document author labels are not public copy.
- Metadata uses `createPageMetadata`; no new imagery or schema was added. Shared interior hero video is retained.
- Desktop/tablet/mobile, route checker, TypeScript, and build checks pass. Full lint remains blocked by pre-existing errors outside this work; manual keyboard traversal remains a final release check. See `docs/content-migration/vision-mission/implementation-qa-report.md`.

### ARS 550D product-page reconciliation

- Implemented the supplied ARS 550D source at `/products/ars-550d`; the controlling visible-copy source is `/Users/baburao/Downloads/ARS Web content/Products/Product - ARS 550D.docx`.
- The source-led route includes the banner, trust bar, overview, eight benefits, mechanical and chemical property tables, certification/download actions, CRS panel, seven FAQs, selling actions, and final CTA. Source-document instructions are not public copy.
- All supplied publishing copy is present. The unavailable brochure remains visibly unavailable; no brochure, current test report, certificate package, approval document, or size/availability document was created.
- Retained assets: `/ars-assets/TMT-Bars.png` and `/ars-assets/CRS.png`. Both are relevant legacy visuals but low-resolution; final crop/usage approval and higher-resolution product, bar-detail, manufacturing, and application imagery remain required.
- Validation completed: targeted ESLint, TypeScript no-emit, production build, `git diff --check`, and a 1280 px built-page browser check with no horizontal overflow. Final post-change tablet/mobile visual QA and manual keyboard interaction checks remain outstanding.
- Metadata uses `createPageMetadata`; product structured data is not implemented. Preview remains index-safe, not production-approved.
- Technical, safety, performance, savings, standards, and certification claims require ARS documentary approval. Local BIS renewal evidence expired on 2025-10-31, and current SGS/SERC product-specific evidence was not supplied.
- See `docs/content-migration/ars-550d/implementation-qa-report.md`. Commit status: pending page-specific commit and push on `homepage-figma-refresh`.

### Audience solution pages

- Engineers & Architects, Civil Contractors, and Dealers & Distributors are implemented as source-led audience pages at `/tmt-steel-bar-guide-engineers-architects`, `/tmt-steel-bar-guide-civil-contractors`, and `/steel-distributors-dealers`.
- Each page preserves its controlling document’s publishing copy and source order. Unavailable brochures, business-support destinations, and approval-dependent downloads are not implied or exposed.
- Their shared audience shell maintains semantic tables and native FAQ disclosures; route metadata remains canonical/social complete and preview-safe.
- Remaining release blockers are ARS evidence approval for claims/certifications, approved higher-resolution imagery and Binders assets, plus dedicated desktop/tablet/mobile and keyboard review. See the page QA reports under `docs/content-migration/engineers-architects/`, `docs/content-migration/civil-contractors/`, and `docs/content-migration/dealer-distributor/`.

### ARS Binders product page

- Implemented the supplied ARS Binders source at `/products/ars-binders`; the controlling visible-copy source is `/Users/baburao/Downloads/ARS Web content/Products/Products - Binders.docx`.
- The route includes the approved hero, trust bar, overview/technical overview, eight reasons, applications, eight benefits, seven FAQs, selling actions, and final CTA. The source’s brochure actions remain visibly unavailable because no approved brochure file exists.
- Binders is included in the Products footer and sitemap. Metadata uses `createPageMetadata`; Product structured data is not implemented.
- At the user's explicit request, Applications and Key Benefits use temporary generated placeholders under `public/ars-assets/placeholders/`. Replace them with approved ARS product or manufacturing imagery before production release.
- Final shared-server desktop/tablet/mobile and manual keyboard review, the approved brochure, approved imagery, and source-owner claim approval remain outstanding.
- See `docs/content-migration/binders/implementation-qa-report.md`.

## Current worktree — preserve and do not stage by default

At the 2026-09-20 handoff update, the documentation files `DEPLOYMENT.md`, `PROJECT_HANDOFF.md`, `README.md`, and `TASKS.md` contain intentional local notes. The unrelated `deliverables/`, `output/`, and `tmp/` directories remain untracked.

Do not use `git add .`. Stage documentation explicitly only after review, and never overwrite or delete unrelated working-tree content.

## SGBC standalone page — implemented, verification pending

- Route: `/sgbc`; controlling source: `/Users/baburao/Downloads/ARS Web content/Sustainability /Sustainability - SGBC.docx`.
- The Sustainability mega-menu link uses the exact `SGBC` label and points to `/sgbc`; the sitemap now includes `/sgbc`.
- All nine source publishing sections are implemented in order. Authoring instructions are excluded from visible copy.
- Evidence used: the badge embedded in the supplied DOCX (`public/ars-assets/sgbc/sgbc-4-ticks-leader-badge.png`) and the existing local SGBC certificate preview/PDF under `public/ars-assets/certifications/`.
- Remaining blockers: ARS confirmation of rating currency, certificate scope/date, citations, and third-party badge/logo permissions; no approved logos exist for the three evidence cards. Build, TypeScript, route, focused lint, and source-render checks pass; desktop/tablet/mobile browser, keyboard, focus, and reduced-motion review remains pending because the workspace Playwright browser executable is unavailable.
- See `docs/content-migration/sgbc/implementation-qa-report.md` for the content-parity matrix and QA status.

## Next task: Road Projects reference template

First inspect all three approved handoffs:

1. `docs/content-migration/road-projects/implementation-handoff.md`
2. `docs/content-migration/bridges-flyovers/implementation-handoff.md`
3. `docs/content-migration/institutional-projects/implementation-handoff.md`

Then implement **Road Projects** at its existing public route as the reference shared project-page template. Do not implement Bridges & Flyovers or Institutional Projects in the same task unless explicitly requested.

Keep their existing routes, do not introduce blocked Binders, Leadership Messages, SGBC, Embodied Carbon, or Green Steel-consolidation work, and do not invent technical claims, assets, project proof, or certifications.

## Required reading before page work

1. `PROJECT_HANDOFF.md`
2. `docs/content-migration/README.md`
3. `docs/content-migration/implemented-pages-audit.md`
4. `docs/content-migration/master-migration-matrix.md`
5. `docs/content-migration/revised-implementation-sequence.md`
6. The applicable page handoff(s)
7. `docs/content-migration/shared-foundation/qa-report.md`
8. `DESIGN_RULES.md` and `DESIGN_SYSTEM.md`

## Verification standard

Before any feature commit:

- Start with `git status --short`, branch, and HEAD verification.
- Explicitly stage only reviewed files.
- Run targeted lint for changed files; document existing unrelated lint failures without cleaning them up opportunistically.
- Run `pnpm --ignore-workspace qa:routes`.
- Run `pnpm --ignore-workspace exec tsc --noEmit` and `pnpm --ignore-workspace build`.
- For blog changes, also run `pnpm --ignore-workspace audit:blog-migration`.
- Use the relevant migration QA report template and document responsive/browser limitations.
- Do not commit, push, or deploy unless the user explicitly authorises each action.

## ARS content progress

- Documents audited: 22/22
- Shared migration foundation: committed
- Content items implemented: 18/22
- Content items fully verified: 0/22
- Ready for development: Road Projects, Bridges & Flyovers, Institutional Projects
- Blocked items: 5
- Estimated content completion: 40–45%

## Sales enquiry duplicate protection — staging, 2026-12-04

- The six sales enquiry routes share a MySQL ledger for duplicate detection and delivery recovery. [Setup and staging results](docs/enquiry-delivery.md)
- Verified the deployment build with isolated MariaDB and simulated providers. The product form reached Thank You after a lost response and retry. Hostinger production rollout is pending approval and requires applying the schema and configuring `ENQUIRY_MYSQL_URL` on the dedicated database.
