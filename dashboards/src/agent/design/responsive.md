<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Keep the reading order and the fit at every width, and plan the phone as a reading, not as a stack of leftovers.

1. [G] The phone order follows the order of the request. When the request gives no order, it is the reading order of the page type: story report (focal, lead chart, other evidence, support, strip, notes); operations (status, first total and its trend, other totals, table); lookup (control, summary, table, trends); KPI wall (groups by importance); comparison (difference, shared chart, details). On a phone the main chart comes before a secondary chart, such as tickets by priority beside monthly revenue, unless the request puts the secondary chart first. In a layout tree, check the order of `default`.

2. [Engine] Breakpoints differ by layout form. The composer uses 700, 1000, 1144 and 1440 px. `rows` use 640, 1024 and 1440 px. A hand-written tree sets its own. The main desktop board is 1100 to 1200 px wide, because an app with a side menu leaves about 1160 px of a 1440 px window: give it two or three columns, and start that tree at 1100 px or less. A tree places every board tile exactly once at every breakpoint. Header controls stay in the header; a board tile cannot be hidden on a phone.

3. [Engine] The composer has one order for every width: story (in `bands` with its stats tile), side, analysis, support, strip, notes. Only a story rail puts the notes beside the story on a desktop. Choose roles so this order matches rule 1, or use `rows` or a tree.

4. [G] No horizontal page scroll at 390 px. Only a dense chart, or a table that the viewer opened in full, may scroll inside its own tile on a phone. Give a table of four or more columns `options.narrow_columns`: the identifying column, the status, and one or two readings. A phone shows these columns, and a button opens the others. At 1000 px and wider no chart scrolls.

5. [G] On a phone, a long figure must not wrap. Lower `hero_size` or use a smaller KPI size for a figure of more than 5 characters in a narrow column.

6. [G] Tablet (700 to 999 px): keep two tiles in a row when both fit their minimum width. Today the composer puts one analysis tile per row on tablet; accept it or use `rows`.

7. [G] Check the published page at 1160, 768 and 390 px, in light and dark. Most cut and hidden tiles show at 768 and 364 to 390 px.

8. [Engine] The rows take the height of their content at each width, also on a phone. Plan only the order of the tiles there.

## Sources

- better-layout (MIT, Jakub Krehel). ideas only, no copied text
- beauty-audit (MIT, MC Dean and Guidance Studio, as recorded for the source audit methods). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
