<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Build an operations page: the current state, what needs action now, the trend against a prior period, and the rows to act on.

1. [Ops] No hero KPI. The focal element is the state that needs action: counts per status, with the bad states in their tone. A reader finds "how many failed" in 5 seconds.

2. [Ops] Put the status first, then the trends, then the table, and reference data such as exchange rates or holidays at the end. A monitor reads from the top down. In `bands`, a stats tile in `story` is the first strip.

3. [Ops] One status has one colour on the whole page: table chips, chart segments and series use the same tone names (`good`, `warning`, `bad`, `neutral`, `info`).

4. [Ops] Pair each total with its own trend (`[kpi_id, chart_id]`) when the source has a series. A total with a prior value shows its change. Two totals that the request calls equal get equal weight.

5. [Ops] The table is the work area. Use compact date and datetime formats, status chips with tones, and move a column with one value in every row into the heading. Give the table room for its rows (fit grows it to 50 rows).

6. [Ops] Show the real refresh time once (`footer: report`). Do not add a "live" sign that has no stale state.

## Valid structures

A. Status beside the trend (works today). `bands` with up to 4 status KPIs in `side` (each with a minimum width up to 292 px) beside the first analysis row. The first analysis row holds the trend pairs. The table takes its own full-width analysis row. On a phone the side readings come first.

B. Status strip first (after engine task E1 "rows accepted" or E3 "section order"). `rows`: a stats strip of the counts per status, then the trend pairs (one with `emphasis: high` if it leads), then the table.

C. Table-led with a status column (works today). `bands` with the table as the first analysis row, totals as `[kpi, chart]` pairs below, counts per status in the strip. Use it when the reader mostly acts on rows and the counts are few. A strip in `strip` is placed last; one in `story` is placed first.

## Phone order

Status, the total that matters most and its trend, the other total, the table. Keep filters in the header.

## Sources

- dataviz (not recorded). ideas only, no copied text
- beauty-audit (MIT, MC Dean and Guidance Studio, as recorded for the source audit methods). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
