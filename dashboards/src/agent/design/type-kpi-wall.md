<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Build a KPI wall or scorecard: many peer readings, grouped so the reader sees which one is off.

1. [Wall] Group readings by meaning (cost, use, quality, speed). One group is one band or one stats strip. Name the group in the band's first tile label or in a short heading note.

2. [Wall] The focal element is the reading that is off: its delta and its good or bad direction (`good_direction`) carry the tone. Do not make one reading large only to have a hero.

3. [Wall] Give every reading a comparison when the source has one: a prior value (`previous`) or a target in the caption. A point returns the prior value as `previous` or `<field>_previous` in the same record; map that field as `fields.previous`. A bare number on a wall says nothing.

4. [Wall] Use the densest tile that holds the readings. Up to 12 readings from one data point go in one stats tile with `columns` equal to the item count. Separate KPI tiles are for readings that need a delta badge or secondary figures.

5. [Wall] Fit the wall to one desktop screen when it is shown on a wall display. Each KPI tile costs 68 px of frame; a stats strip is about 164 px tall at desktop.

6. [Wall] Pre-scale large numbers (for example `tokens_billions` with unit `B`) until a compact number format exists (tile task T2).

## Valid structures

A. KPI rows by group (after engine task E1 "rows accepted"). `rows`, one row per group, 4 KPIs per row at 1024 px and up to 6 at 1440 px. Optionally one leading KPI with `emphasis: high` in the first row.

B. Strip wall (after E1). One to three stats tiles, one per group, each a full-width row. The densest form. Use it when deltas are not needed.

C. Scorecard with trend (works today). `bands` with the group totals as `[kpi, chart]` pairs in analysis rows of 2 or 3, and the remaining readings in the strip.

## Phone order

Groups in order of importance; inside a group, the reading that is off first.

## Sources

- dataviz (not recorded). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
