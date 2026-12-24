<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Build a lookup or monitoring page: the reader finds one row or watches a few live signals.

1. [Lookup] The control and the table are the focal element. Put the filter in the header and the table high on the page. No hero KPI.

2. [Lookup] Make the table easy to scan: pick and order columns by the reader's question, use compact dates, status tones, and right-aligned numbers. Remove a column that holds one value in every row and state that value in the heading.

3. [Lookup] Show every requested row. A table grows to fit up to 12 rows; more rows scroll inside the table with a visible cue. Never cut rows to save height.

4. [Lookup] Summary readings are few (2 to 4) and help the search: counts that match the filter, the newest time. Put them beside the table or in one strip, not in a wide band of lone numbers.

5. [Lookup] For monitoring, show the signal and its limit together. Today no tile draws a target line: put the limit in the label or caption, and name the gap (tile task T5).

6. [Lookup] Density is high. Body text stays at the tile size (14 px in tables). Do not stretch rows to fill a screen.

## Valid structures

A. Table hero (works today). `bands`: 2 to 4 summary readings in `side` beside the first analysis row, the table alone as the first analysis row.

B. Watch list (works today with `bands`; better after E3). A status strip, then the recent-events table, then one or two small trends. Use it for "keep an eye on" requests.

C. Master and detail (hand-written tree only). The list in a column beside its detail tiles. Today `side` refuses a table (minimum width 480 px), so it needs `layout` with a design reason. Use it only when the request asks to see one item's details beside the list.

## Phone order

Header control, summary readings, table, then trends.

## Sources

- better-layout (MIT, Jakub Krehel). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
