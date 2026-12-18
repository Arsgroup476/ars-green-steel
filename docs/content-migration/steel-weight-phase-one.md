# ARS steel weights, Phase 1 staging review

The approved W1–W5 copy comes from `ARS_P1_Steel_Weight_and_Price_Developer_Handoff.md`. The comparison uses the legacy extraction, the last approved content at `0815370` and the public ARS pages. Keep the original extraction intact. No production release is part of this review.

| Item | Local result | Change and preserved content |
| --- | --- | --- |
| W1 · `/blog/tmt-steel-bar-weight.html` | Pass | Distinguish cut lengths in the takeaway and chart. The hero, listing excerpt, tolerance, calculator action and existing bundle and tonne data remain. The 8 mm guide and product have separate links. |
| W2 · `/blog/8-mm-rod-weight.html` | Pass | Correct the two summaries and the paragraph below `what-is-the-weight-of-8mm-tmt-rod`. Keep both contextual links and all other body content. |
| W3 · `/blog/12mm-rod-weight-chart.html` | Pass | Replace the two truncated previews only. Preserve the complete [approved calculation](12mm-rod-weight-correction.md), chart, body and return link. |
| W4 · `/8-mm-steel-rod` | Pass | Keep the first question and answer and replace four repeated answers with the supplied pairs. |
| W5 · `/12-mm-steel-rod` | Pass for approved scope | Correct two benefit references and replace the five copied 8 mm FAQs. Keep the three visible 0.890 kg/m references until ARS confirms a display change. |
| R1 · State comparison | Hold | Requires current rates and approved dates from at least two states. |
| R2 · Tamil Nadu history | Hold | Requires at least two approved dates with comparable terms and a matching current rate. The automatic display date is not a price history. |

## Nominal weight check

Values in kilograms use the published kg/m multiplied by 12 or 12.2. Keep the approved bundle weights, which are calculated before rounding the single bar. Calculator prices use separate workbook mean weights.

| Diameter | kg/m | 12 m | Approx. 40 ft | Bars per bundle | Bundle kg | Approx. bars per tonne |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 8 mm | 0.395 | 4.740 | 4.819 | 10 | 48.190 | 208 |
| 10 mm | 0.617 | 7.404 | 7.527 | 7 | 52.692 | 133 |
| 12 mm | 0.888 | 10.656 | 10.834 | 5 | 54.168 | 92 |
| 16 mm | 1.580 | 18.960 | 19.276 | 3 | 57.828 | 52 |
| 20 mm | 2.470 | 29.640 | 30.134 | 2 | 60.268 | 33 |
| 25 mm | 3.850 | 46.200 | 46.970 | 1 | 46.970 | 21 |
| 32 mm | 6.310 | 75.720 | 76.982 | 1 | 76.982 | 13 |

## Local verification

- Built the isolated branch and checked the initial HTML against the approved copy and production. URLs, titles, H1s, descriptions, canonicals, social metadata and images matched. The only link changes were the two destinations under the 8 mm weight section.
- Checked 360, 820 and 1440 px with reduced motion. The first four columns fit together at 360 px. At the far end the sticky diameter and three remaining columns fit together. No page overflow.
- Both product pages retain native `details` and `summary` controls. Enter, Space and click opened and closed the answers. Each page has five distinct answers and a single matching FAQPage object. The decorative plus is hidden from assistive technology.
- The build, TypeScript, internal routes and assets, 94-post migration audit and 13 offline checks passed. Lint reported 14 pre-existing warnings outside these files. No forms were submitted.
