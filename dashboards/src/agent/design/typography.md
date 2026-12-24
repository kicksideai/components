<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Use the theme's type and the tiles' size steps to make figures, labels and notes readable and ordered.

1. [G] Never choose a font. Fonts belong to the host theme. Make hierarchy from size steps, weight and position.

2. [Engine] The size steps you can set: KPI `size` hero (up to `hero_size`, 32 to 112 px), support (up to 48 px), default (32 px), compact (24 px). Stats values are 21 px with 12 px labels. Table text is 14 px. Use at most three KPI sizes on one page (for example hero, support and compact), and do not add sizes with page CSS. A `::part()` rule may set weight, spacing or colour of a part with theme tokens, but not a new size step.

3. [G] Peers look alike. Readings with the same role use the same KPI size and the same label pattern.

4. [G] A unit has a space when it is a word: "1,240,000 calls", "42 ms", "18%". Put the leading space in the unit string (`" calls"`) when the tile appends it verbatim.

5. [G] Headline figures stay short. A KPI value, a secondary figure or a stats item has at most 7 digits; pre-scale larger values in the data point (for example `tokens_billions` with unit `B`) until a compact format exists. Exact long readings are fine in tables and in a chart's value list.

6. [G] Labels are in sentence case, name the quantity, and have no trailing colon. Titles do not repeat the page scope or period on every tile; add a scope only where it differs from the page filter (for example "Sessions / All models" on a page filtered by model). When most readings in one tile share a scope, name it once and keep it out of each label: in the tile title (title "Usage, all models"; labels "Calls", "Tokens"), or, for a tile without a title such as stats, in the text or heading next to the tile (for example "Readings are for all models, except cache share and total tokens, which follow the Model filter"). A tile label stays as written, so a reading whose scope differs from that note says so in its own label or in the note.

7. [G] The focal caption, if any, is a live claim (`options.claim`) of at most 6 words or 40 characters. Method, scope and caveats go in the subtitle or the notes.

8. [G] Every line of copy has one job. Remove repeated headings, repeated sentences and slogans. A note sentence appears once on the page.

9. [G] Check every note to its last line at 390 px in the real renderer. The Markdown renderer sets its own type.

## Sources

- ui-typography (not recorded). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- frontend-design (Apache 2.0). ideas only, no copied text
