# P1-CTR preview review, 22 December 2026

The 20 December 2026 CTR handoff covers two pages. The baseline is the approved NEW-01 to NEW-03 tree at `897d89c`, released as ARS `64190fd` via PR #26. Compare with the migrated sources in `src/data/legacy-pages.json`, the [price restoration](steel-price-today-restoration.md) and the [weight audit](steel-weight-phase-one.md). Keep the newer price H2 and both comparison tables. No release or Search Console action is included.

## Price list

- CTR-01 adds a seven-row CSV below the size selector on `/tmt-steel-price-today`. A download requires all rates and a confirmed review date for the selected state and grade. All selections currently show the disabled message.
- Enter only ARS-confirmed YYYY-MM-DD reviews in `rateReviews` in `src/lib/price-list.ts`. Confirm the grades covered by each date and clear obsolete reviews on workbook changes. Neither the workbook approval nor the three-day display date is a rate review. NEW-03 still has its own effective-date requirement.
- CTR-02 uses the same validated Tamil Nadu Fe 550D rows, default 12 mm reference and review date for the server metadata. Missing data gives the approved non-numeric fallback. The existing automatic label is unchanged. The hero separately identifies a confirmed review when available.
- Keep R1 and R2 on hold.

## Weight article

- CTR-03 keeps the existing HTML table, notes and commercial calculator link. The additional per-foot text and downloadable PNG use the seven nominal weights. The supplied embedded chart was 610 × 614. The 1440 × 1450 preview was typeset from the ARS values. Obtain approval of this rendition or replace it with the original before release.
- CTR-04 adds section 2 of 9 on `/blog/tmt-steel-bar-weight.html`. The interactive estimator uses nominal weights and 12 m, 12.2 m or a custom length. It keeps milligrams through multiplication. Quotation and commercial bundle calculations remain separate.
- CTR-05 previews the supplied title and description for this article only. The H1, publication date, Article headline, FAQs and existing section IDs are retained.

## Checks and holds

Both metadata tests use `src/lib/ctr-preview.ts` for development and Vercel preview only. Keep the existing production metadata until SEO records the seven-day baseline and approves timing, including the intervening price-page release. The price claim requires a working CSV, and the weight claim requires a working chart download and calculator.

The local preview was compared with the public pages for H1, canonical, JSON-LD, original links, tables, article content, price form fields and tracking IDs. Checked 360, 390, 820 and 1440 px, including the four handoff examples, precision cases, invalid input, chart downloads and disabled selections. Exercised the eight enabled downloads at two widths with temporary review dates in a separate local copy. No lead was sent. Run `node --test scripts/check-*.mjs` for the workbook, date, CSV, analytics, enquiry, link and asset checks.
