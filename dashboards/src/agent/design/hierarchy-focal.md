<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Make one thing lead the eye, and let everything else step back in a clear order.

1. [G] A page has one focal element or none. Story, operations, KPI wall and comparison pages have one (see the type guide for what it is). A lookup page may have none: its control and table lead.

2. [G] Spend boldness in one place. At most one tile has `emphasis: hero`. Other tiles are `default` or `quiet`.

3. [Story] A focal number is a KPI with `size: hero`. At 1000 px and wider its value is at least 72 px (measured, hard on hero pages). Use `hero_size` 96 to 112 when the column is at least 248 px wide and the figure has at most 5 characters (for example "+38%"). Lower `hero_size` for longer figures, or the figure wraps.

4. [Story] [Ops] Scale contrast: the focal figure is at least 2.0 times the next largest figure on the page at 1000 px and wider, and at least 1.5 times on a phone. Reference: the Ultraviolet focal value is 109 px against 48 px support values at 1440 px (2.27), and 90 px against 48 px at 390 px (1.88).

5. [Story] [Ops] When the page has a lead chart, it is wider than half the board at 1000 px and wider, alone in its row or beside one narrow round chart.

6. [G] The focal figure appears once. A text tile never repeats a figure from another tile. Another figure may appear again only when each place answers a different question, for example a card's secondary figure, the summary strip, or a ring's reading. The Ultraviolet page shows 84,500, 80% and 480 twice and 384 three times in this way.

7. [G] Unequal content gets unequal space. A minor count never gets the same span as the main chart. [Story] [Ops] At desktop, a page of 6 or more tiles has at least two different tile widths and at least two different band column counts. [Compare] [Wall] Equal sides or equal peers are equal on purpose; make the difference or the reading that is off stand out instead.

8. [G] Order by importance: summary before detail, the reading before its label context, the state that needs action before the normal state, and reference data at the end (`read-the-request` rule 11).

9. [G] Eyebrows (small all-caps labels) only on the page header and on the focal tile. Never one above every tile.

10. [G] Small readings never stand alone in a wide band. Fold them into a sibling card's secondary figures or into one stats strip.

11. [G] Each figure in the lead card carries its change: give `previous` to each item of `details` where the record has the earlier value. The lead card also has the input `trend` when the source has a time column: `read-the-request` rule 14 has an example with the query.

12. [G] The label of the lead figure names the figure: "Revenue this month". An eyebrow such as "Month to date" adds the period and never takes the place of the label. Keep the label when you change the card.

## Sources

- frontend-design (Apache 2.0). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- ai-slop-audit (MIT, ungspirit, RealMrHex, Damola Akinleye and Guidance Studio, as recorded for its source ideas). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
