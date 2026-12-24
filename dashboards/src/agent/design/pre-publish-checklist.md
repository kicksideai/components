<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Answer these questions before you publish a build or a structural change. Every answer must be "yes", or name the engine or tile limit that blocks it.

[M] marks an item that the server or the review also measures. [A] marks an item that only you can judge. All items are [G] unless a type tag limits them.

## Plan

1. [A] Did you write the page's job in one sentence and pick a page type?
2. [A] Did you choose one structure from that type's guide, and say why it fits better than the others?
3. [A] Does the page have the focal element that its type guide names (one, or none for a lookup page), and is it the thing the reader came for?
4. [A] Is at least one visual decision tied to this data, and does it show in the first screen?
5. [M] Is every single record a stats strip or a number card, every category chart or table sorted by its first measure (unless the names have their own order), and no text tile only a label of the page? Does each tile answer a different question? A summary strip may restate readings that a card also shows.
6. [A] Does the order of the tiles follow the order of the request, also inside each row and on a phone, with the main chart before each secondary chart? Does the page show only what the request asks for?

## Content

7. [M] Does the focal figure appear only once, and does no text tile repeat a figure from another tile?
8. [M] Does no sentence or note appear twice on the page?
9. [A] Is the focal caption, if any, a live claim (`options.claim`) of at most 6 words or 40 characters that gives a fact which the change and the baseline do not give, and is no figure of the data typed into a title, label, eyebrow, subtitle, badge or caption?
10. [M] Do titles and labels name the subject in the words of the reader, with no source and no method in them, and without repeating the page scope or period? Is each word about the inside of the system one that the user wrote (`design_check.user_words`)?
11. [A] Is every headline figure (KPI value, secondary figure, stats item) at most 7 digits, pre-scaled if needed?
12. [A] Does every comparison use equal periods, the same unit and a stated base, and are two periods two series on one axis? Does each figure of the lead card carry its change?

## Structure and fit

13. [M] Is every board tile placed exactly once in every layout tree?
14. [M] [Story] [Wall] Does every support KPI sit on a card surface with 2 to 4 secondary figures (or a baseline), instead of alone as a bare number?
15. [M] When the page has peer readings from one data point, are they in one stats strip, with `columns` equal to the item count?
16. [M] Is there no hole of more than 32 px beyond the frame between tiles in a column, none above the strip or under a band, and no short tile alone beside a tall chart?
17. [M] Is the header free of text blocks other than the eyebrow, title, subtitle and controls?
18. [M] At 1000 px and wider, is the lead chart, if any, wider than half the board, and does no chart scroll sideways?
19. [M] [Story] Is the focal figure at least 72 px and at least 2.0 times the next largest figure at 1000 px and wider?
20. [M] Is the board height within the type's budget (for a story report, at most 1.6 screens in the wide desktop layout, or more when the page needs more than eight tiles)?

## Look

21. [M] Does one status keep one tone in chips, charts and series, with text beside the colour?
22. [M] Do all tiles of the page have the same surface, and do two short strips stand side by side? Does a small table stand beside another small tile, and not alone in a full row?
23. [A] Is at most one tile `emphasis: hero`, and are eyebrows only on the header and the focal tile? With or without an eyebrow, does the focal tile have a label that names its figure?
24. [M] After publish: at 1160, 768 and 390 px in both themes, is no tile cut or hidden and is there no horizontal page scroll?

## Faults that a reader sees at once

One of these faults limits the impact score to 60. Check each one, and send its id in `failed` when you cannot fix it.

- F1 A card that shows a label and no content.
- F2 A word about the inside of the system in a title, label or heading, such as storage, database, fallback or API, that the user did not write for this tile.
- F3 A line or a bar that falls only because the last period is not over, without a mark for it. A hollow point without a line to it, or a light bar with an outline, with a text such as "Dec so far" is the mark, and then it is no fault. A `stacked_area` has only the text in its legend as its mark: no fault either. A bar of its own series for that period, with a name such as "so far" in the legend, is the mark too.
- F4 A text that contradicts a number on the page.
- F5 Raw codes or raw names, such as "US-AL" or "this_month", where the reader expects words.
- F6 Two formats for the same kind of value in one tile, such as "$1.2M" and "$1,204,332".
- F7 A large blank area in the first screen.
- F8 A heading with nothing under it.
- F9 A chart or a number without the name of what is measured, such as the title "Regions, same days last month" over bars of revenue.

Then answer: which three facts does the reader read first, and are they the right ones?

## Sources

- beauty-audit (MIT, MC Dean and Guidance Studio, as recorded for the source audit methods). ideas only, no copied text
- frontend-design (Apache 2.0). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
