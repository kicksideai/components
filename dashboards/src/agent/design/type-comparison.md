<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Build a comparison page: A against B, now against before, or a ranking of peers, with the difference as the focus.

1. [Compare] The focal element is the difference: a KPI whose `previous` is the other side, or a chart where the two sides share one axis.

2. [Compare] Compare like with like: equal periods, the same unit, the same scope and the same filter. State the periods in the subtitle or labels. Show two periods as two series on one axis, January to December, so that the same month stands at the same place.

3. [Compare] Give the two sides equal width and the same tiles in the same order. Unequal space suggests a winner that the data has not shown.

4. [Compare] Comparable charts share a scale. Bars start at zero.

5. [Compare] For a ranking, sort largest first, keep every value readable, and use a table when there are more than about 7 peers. Today there is no horizontal bar kind (tile task T4): use a sorted vertical bar for up to about 12 peers, else a table.

6. [Compare] Use one colour per entity on the whole page. The entity keeps its colour after a filter.

## Valid structures

A. Delta first (works today). `bands`: the delta KPI (with `previous`) in `story`, then one chart with both sides as two series, then a table with the A, B and change columns.

B. Side by side (after engine task E1 or with `layout` and a design reason). Two equal columns with mirrored tiles. On a phone, decide by the question: one side after the other when each side is read alone, or measure by measure when the reader compares each measure.

C. Ranked list (works today). `bands`: the sorted bar chart as the lead chart, the full ranked table below, and 2 to 3 summary readings in `side`.

## Phone order

The difference first, then the shared chart, then the details.

## Sources

- dataviz (not recorded). ideas only, no copied text
- beauty-audit (MIT, MC Dean and Guidance Studio, as recorded for the source audit methods). ideas only, no copied text
