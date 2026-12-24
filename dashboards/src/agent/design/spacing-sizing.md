<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Set spacing, panel sizes and density with numbers, so the page is neither spacy nor cramped.

The engine sets the frame, so the agent controls spacing through structure and tile choice.

1. [Engine] On current pages (frame version 2), each tile has a frame: 12 px margin, 10 px padding, and a 24 px footer that is reserved even when empty. A tile costs 44 px of width and 68 px of height beyond its content. The gutter between tiles is 24 px and cannot change. Tile content starts about 22 px inside the card edge. Pages stored before frame version 2 use a 14 by 38 px frame without padding.

2. [G] Group by meaning with structure, not with gaps. Because the gutter is fixed, a group is a band, a column or one card. Related readings share one tile (secondary figures, one strip) or one band. The gap between groups must look at least twice the gap inside a group: use a card edge or a band, never extra empty height.

3. [G] No hole between tiles. In one column, the space from a tile's frame to the next tile (or to the end of the page) is at most 32 px beyond the normal frame. A taller neighbour does not excuse a hole under a short tile. Exception: a declared independent column (a story rail) may end before the analysis beside it, if it reaches at least half the analysis height.

4. [G] No hole above a strip or a band. A band of support tiles ends at the same line, so the strip below starts one gutter after the band. Cards in a band stretch to the band height; a plain tile that is shorter than its band by more than 32 px is a hole: fold it, give it a card and secondary figures, or move it.

5. [G] Empty space inside a tile is at most 40% of the frame and at most 160 px (80 px for a table). Put tiles of about the same height side by side. A short tile beside a tall chart leaves an empty card: stack two short tiles beside the chart (in `bands`, use `side`), or give the short tile a row of its own.

6. [G] No header block. The header holds eyebrow, title, subtitle and controls only. Put data notes ("demo data", method) in the notes tile, not under the title.

7. [G] Height budget by type, in desktop screen heights: story report 1 to 1.6 in the wide desktop layout (Ultraviolet is 1,384 px, about 1.54); KPI wall at most 1; operations and lookup as tall as the table needs, with the status and the first table rows in the first screen. A narrower layout may grow when rows must stack to preserve tile minimum widths.

8. [Engine] Use the tile minimums, frame included, only to estimate the height of the page and to match the tiles of a band: Cartesian chart at least 388 px (428 px for a Chart.js chart with `size: values`), narrow round chart 348 px, stats strip about 164 px at desktop, note text tile at least 110 px, bare KPI fixed at 208 px (140 px plus frame), support KPI at least 268 px.

9. [Engine] Rows take the height of their content. Choose only the order, the columns and, for a chart, its preferred height. A row is as tall as its tallest tile. A chart keeps its preferred height between 260 and 420 px. Beside a shorter table or another shorter tile it takes the height of that tile, but not less than 260 px or its own least height. Only a page with `row_height: fixed`, for a wall display, keeps px heights; there, run `fit_panels` after the first capture.

10. [G] Density by type: story report about 8 to 12 tiles; operations and lookup 4 to 8 tiles with one dense table; KPI wall up to 12 readings per stats tile; comparison 4 to 8 tiles. Fewer, fuller tiles beat many thin ones.

11. [Engine] A bare KPI (no caption, details or baseline) is fixed at 140 px of content and cannot share an engine row with a chart. Add a caption, secondary figures or a baseline, or use `size: support`.

12. [Engine] The composer puts two strips of at most three readings side by side at 1000 px and wider. A strip with more readings takes the whole width. A KPI may stand beside such a strip: name both in `strip`.

## Sources

- better-layout (MIT, Jakub Krehel). ideas only, no copied text
- bencium-controlled-ux-designer (not recorded). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
