<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Avoid these patterns. Each one has a reason and a fix.

| # | Anti-pattern | Why it fails | Fix | Tag |
| --- | --- | --- | --- | --- |
| A1 | Four equal charts in a 2x2 grid | Nothing leads the eye, so the page reads as boring | One lead chart wider than half the board; pair the rest | G |
| A2 | The main number as small text in a text tile, or repeated in another tile | The finding loses its scale and is counted twice | One focal KPI with its claim and baselines | G |
| A3 | Bare KPIs alone in a wide band | A mostly empty card reads as unfinished and spacy | Fold into a sibling card's secondary figures or one stats strip | G |
| A4 | Totals in one band and their trends in another band | The reader matches them by memory; the page grows | `[kpi_id, chart_id]` pair, the total above its trend | G |
| A5 | Two round charts alone in a row | Rings stay small and leave empty space | A round chart beside a wider tile | G |
| A6 | A column with one value in every row | It repeats a constant and costs width | State the value once in the heading | G |
| A7 | A plain (unframed) short tile in a band of taller tiles | A hole opens under it, often right above the strip | Card surface and secondary figures, or fold it | G |
| A8 | A text block under the title ("Demo data", method) | It pushes the first tile down by about 90 px | Move it to the notes tile | G |
| A9 | The same meta suffix on every tile title ("Daily calls · selected model · 90 days") | Template chrome; it adds words without information | Page scope in the subtitle; a scope on a tile only when it differs | G |
| A10 | A long meta caption on the focal figure | It wraps to 3 lines at hero size and hides the claim | A claim of at most 6 words; meta text in the subtitle or notes | Story |
| A11 | A polish round that adds height without new content | The page gets taller and weaker | Put tiles of about the same height side by side; with fixed rows, keep heights from `fit_panels` | G |
| A12 | Removing a visual to clear a review finding | The page loses its at-a-glance summary | Resize or move the visual; keep it | G |
| A13 | A ring made of unrelated totals to fake "progress" | It states a part of a whole that does not exist | Name the missing tile; use a KPI with a caption | G |
| A14 | Pixel heights for KPI, stats, table or text tiles | The rows take the height of their content, so the numbers do nothing | Leave the size out; set one only for a chart | G |
| A15 | Long figures such as "2,480,000,000" in a KPI or strip | They wrap or dominate the row | Pre-scale to "2.48B" in the data point | G |
| A16 | Glow, gradient or hero emphasis on every tile | No element leads; it reads as decoration | Spend boldness on one tile | G |
| A17 | Status colours for ordinary categories | The reader sees an alarm that is not there | Category colours for categories; tones only for state | G |
| A18 | The same structure for every request | Pages look copied and miss the reader's job | Pick the structure from the page type and the data | G |
| A19 | Copying the Ultraviolet sizes as defaults on every page | It forces one report's geometry onto other jobs | Use the type guide; Ultraviolet is one example of a story report | G |
| A20 | Asking the owner about a size warning that a "yes" cannot fix | It loops and costs a run | Fix it or name the limit in the notes | G |
| A21 | A figure of the data or a direction typed into a title, label or caption ("Revenue up 46.9%") | It is false after the next data change | `fields.previous` and `baseline_label` of a KPI: the change chip shows the number and stays true. `options.claim` for a fact that they do not give ("Target reached"). Or a text that names the subject only | G |
| A22 | A table with one row | The reader meets a grid with nothing to compare | A stats strip, or a number card with details | G |
| A23 | A text tile of two or three words that names the page ("Morning briefing") | The page has a title, and the tile takes the first place | Remove it | G |
| A24 | A title that names the source or the method ("Newest orders · Storage") | The reader does not know the inside of the system | Name the subject; put the source in the notes, in plain words | G |
| A25 | A card for one word ("On time") | It takes the space of a reading and has no context | A text item in the strip of the same record | G |
| A26 | A strip without a card among cards | It looks like a leftover | The same surface for every tile | G |
| A27 | A column of codes, or a tile that nobody asked for | It hides the facts that the reader needs | Leave it out | G |

## Sources

- ai-slop-audit (MIT, ungspirit, RealMrHex, Damola Akinleye and Guidance Studio, as recorded for its source ideas). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- frontend-design (Apache 2.0). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
