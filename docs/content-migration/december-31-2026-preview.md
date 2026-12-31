# ARS staging review · 31 December 2026

**Preview only.** Branch `codex/ars-dec31-fe-cal-net` starts at `4874ae0`, matching the ARS release tree at `2dacf5d`. Scope comes from `ARS_Steel_Developer_Handoff_31_Dec_2026.md` and approval for six tickets plus two article metadata changes. The migration baseline is `src/data/legacy-pages.json`, the approved article registry and public HTML at review time.

## Intentional changes

| Ticket | Preview path | Change and retained behaviour |
| --- | --- | --- |
| FE-A | `/blog/difference-between-fe-500-tmt-grade-bar-and-fe-550d-tmt-grade-bar.html` | Put the supplied definition under the first question, remove its duplicate and rename the fourth heading. Both guides retain the two original fragments. Keep the opening, takeaway, specifications, chemistry, Fe 550D answer, comparisons and product links. |
| FE-B | Same article | Add one paragraph linking to the two corresponding comparisons in the grades guide. |
| CAL-A | `/tmt-steel-calculator#calculator` | Land on the inputs, distinguish 12 m ordering from the separate rod length tool, and mirror the supplied description across search and social metadata. |
| CAL-B | Same calculator | Reject fractional counts and weights that round to zero rods. Suppress results and quote routing while a row is invalid. Show requested and calculated kg and the difference using displayed hundredths. Preserve workbook weights, prices, GST and bundle rules. |
| NET-A | `/our-network#dealer-search` | Use the PIN field for complete PINs. Group exact city matches first, normalise the two Mylapore spellings for search only and paginate unique codes in groups of 24. No source records changed. |
| NET-B | `/our-network#chennai-dealers` and `/our-network#coimbatore-dealers` | Add initial HTML city guidance and contact links, synchronise Tamil Nadu and city filters with the URL, and update the three descriptions. The feed has no verified featured list. Keep ordinary results and all five other shortcuts. |
| P1-CTR-05 | `/blog/tmt-steel-bar-weight.html` | Use the approved title and description for HTML, Open Graph and Twitter. Preserve chart, calculator, download and article content. |
| PCC vs RCC | `/blog/difference-between-pcc-and-rcc.html` | Override only the HTML title. Preserve existing social titles and descriptions, definition and table. |

## Verification and holds

- Compare the original public HTML and the local build for one title, unchanged H1, canonical, images, tables, structured data and retained links on all five pages. Check the full weight and PCC article text and social metadata separately.
- Test the local build at 360, 390, 820 and 1440 px. Check both guides, destination headings, the first State field after one tap, paste, mode changes, mixed valid and invalid inputs, quote handoff without submission, PIN and city filters, Reset, pagination and history. Check both city anchors and contact destinations with JavaScript disabled.
- Run `node --test scripts/check-*.mjs` and `npm run qa:routes`. The dealer counts in `scripts/check-calculator-dealers.mjs` describe the December feed only. Chennai has 179 exact matches with filters cleared and 178 with Tamil Nadu selected. One city record has no state. PIN 600001 belongs to Mannadi and is excluded when the Chennai city filter is active.
- The automatic date and effective-date safeguard are unchanged. P1-CTR-01 and NEW-03 are already wired. Approved effective dates remain unavailable, so leave the CSV disabled and comparison control hidden. Keep the separate CTR-02 price description preview-only. R1 and R2 stay on hold.
- No form, tracking, CRM, Sheets, database, deployment configuration or production changes. Production requires separate approval.
