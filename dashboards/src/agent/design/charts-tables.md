<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Pick the display from the reader's question, then set it up so it reads without a tooltip.

1. [G] Decide the form before colour. Is it a chart at all?

   | The reader must | Use | Not |
   | --- | --- | --- |
   | Read one current value, maybe against a prior | KPI with `previous`; add the input `trend` for its recent course | a one-bar chart |
   | Read a handful of peer numbers from one record | one stats tile, `columns` equal to the item count, each item with `previous` when the record has it, or a KPI with `details` | a grouped bar chart, or a table with one row |
   | See change over time | line; area for one series (`chart.echarts` `area`) | a table of dates |
   | Compare two periods, such as this year and last year | two series on one axis (January to December); the earlier one is drawn quiet, name it with `compare` | one long line over both periods |
   | See each series' share of a total over time | `stacked_area` or `stacked_bar` | several separate lines |
   | Read one part of a known total | ring (`value`, `total`) | a two-slice pie |
   | See how one whole splits, at most 6 parts | doughnut (the total stands in the ring; severities are ordered from the worst to the least), or a sorted bar | a doughnut without values |
   | Compare or rank peers | bar sorted largest first; a table above about 12 peers | a doughnut |
   | Find or act on rows | table with formats and tones | a chart |

2. [G] Each chart answers a different question. Repeat a measure only for a different scope, comparison or level of detail.

3. [G] Sort a category chart or table by its first measure, largest first. Keep the given order only when the names have an order of their own, such as time, priority or size. Bars and areas start at zero. Comparable charts share a scale, a unit and a date range. Equal periods for every comparison; state the periods.

4. [G] Keep missing and zero apart. Use `missing: "zero"` only for counts and sums, never for averages or rates.

5. [G] A marker on a named event: one to three `annotations` per chart, each with a short label, and a caveat in the chart context when the timing is illustrative.

6. [G] A legend for 2 or more series; no legend box for one series (the title names it). Never a number on every point.

7. [G] When there is room for two tiles, pair a round chart with a tile that is not round. In a single-column layout, a round chart may have its own row. A ring stays small in a tall slot (capped at 160 to 200 px), so do not put it beside a much taller tile.

8. [G] Tables: compact `date` and `datetime` formats for every date column; `status` format with `tones` for state columns; move a column with one value in every row into the heading. The table takes the height of its first 12 rows and scrolls to the others with a cue. Put the status and identifying columns first, and show only as many columns as fit at 390 px before the scroll cue appears.

9. [Engine] A Cartesian chart reads best at about 388 px of height with frame. Beside a shorter table it gets lower, but never below its own least height or 260 px, and a row height that the page sets stays. A dense time axis needs 24 to 28 px per label; at 1000 px and wider no chart may scroll sideways.

10. [Engine] Missing today: target or reference line, shaded period, horizontal bar, heatmap, funnel. Do not fake one (for example a ring of unrelated totals as "progress"). Use the nearest honest form and name the gap in the answer.

11. [G] Without `chart.echarts` on the host, use `chart` (bar, line, doughnut). Area glow, rings, stacked areas and markers are then not available; build the focal moment from size and position.

12. [G] A trend line in a KPI (`trend`: a point with a time column and one measure) belongs to the lead figure and to at most three other cards. It needs at least 14 points, and `trend_label` names it where the catalogue lists this option. It has no axis, so do not use it in place of a chart that people must read.

13. [G] One record is one strip. Its status is a text item of that strip, with `format: "status"` and `tones` where the catalogue lists them. Never make a separate card for one word. One object with a few rates is one record too: read the object itself as one row (for an HTTP source, name the object in `records` and leave `entries` out), and show a strip with one item for each rate: label "EUR", `decimals: 4`, as in 0.9317. A table of three rates leaves an empty area beside a longer table. A strip beside a table or a chart gets `layout: "list"` where the catalogue lists it: one row for each item, as in a table. The check warns `stretched_strip` about a strip without it.

16. [G] A table of two or three short columns and up to six rows does not take a full row: half of its card stays empty. Put it beside another small tile, for example the holidays beside the strip of rates with `layout: "list"`: `analysis: [["holidays", "rates"]]` in `bands`. The check warns `sparse_table`.

17. [G] Tones name only values that the data, the request or the source description gives. Read the values of a status in its source, for example "On time" and "Behind" in the workflow. Do not invent a value such as "Late". When you know only one value, give only its tone.

14. [G] The running period is not over. Leave it out of a line or a bar series, or compare the same days of both periods, so that no line falls for this reason alone. Where the catalogue lists `open_period`, the chart marks a period that is not over, and it can stay: a line ends before it and a hollow point stands at its value, and a bar is light with an outline. A `stacked_area` shows only the text, such as "Dec so far", in its legend.

15. [G] One tile writes one kind of value in one format. Show names and not codes.

## Sources

- dataviz (not recorded). ideas only, no copied text
- beauty-audit (MIT, Otabek Abdiraimov and Karthik S, as recorded for dashboard data checks). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
