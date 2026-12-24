<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Score whether a page is boring or has a WOW moment, with five criteria that a reviewer can measure or see.

Score each criterion 0, 10 or 20. Impact is the sum (0 to 100). Give the sum as it is: when the page has a fault of the list below, the tool lowers a higher impact to 60. The goal of a polish run is impact 80 or more with no criterion at 0; a host can set another goal. A page below the goal without a hard finding is good to use. Every score names its evidence: a measurement, a capture (page, revision, width, theme) and the area. Judge by the page type (see `read-the-request`); the same rubric applies to every type.

## W1. One focal moment [G]

- 20: One element leads, and the reader finds it first. Story: focal figure at least 2.0 times the next largest figure at 1000 px and wider (1.5 times on a phone), or a lead chart wider than half the board. Operations: counts per status with their tones in the first screen. Lookup: the control and the first table rows in the first screen. KPI wall: the reading that is off carries its delta tone. Comparison: the difference is a figure or sits on one shared axis.
- 10: A focal element exists but competes: a peer of the same size or emphasis, or a ratio between 1.3 and 2.0.
- 0: Nothing leads: equal cards, a 2x2 grid of equal charts, or the main number as small text in a text tile.
- Evidence: focal size and next figure size in px, lead chart width share, the first-screen capture.

## W2. Size follows importance [G]

- 20: Space matches the weight of the content for this type. Story and operations: at least two different band column counts and at least three different tile widths at desktop. Lookup: the table takes the most area; summary readings are smaller. KPI wall: groups are visibly separate and the reading that is off stands out by tone or position. Comparison: the two sides are equal on purpose, and the difference section looks different from the detail section. On every type, at most one full-width single-tile band, not counting a stats strip, a table, a time chart or the note that closes the page. The main number and the main chart below it count as one band: these two rows are a normal opening.
- 10: Size follows importance in part: for example only two tile widths on a story page, or the same band formula twice in a row.
- 0: One formula down the page that ignores importance: identical cards for unequal content, or stacked full-width single tiles.
- Evidence: the band column sequence and tile widths at 1160 px, read against the page type.

## W3. A subject-specific decision [G]

- 20: At least one visual decision that only this data supports is visible in the first screen: a marker on a named event, one status colour carried from chips to chart, a ring for a part of a known total, one emphasised series, a focal claim with its baselines.
- 10: A decision exists but sits below the first screen, or it is generic (glow or a gradient with no data reason).
- 0: None. After a title change, the page would fit any similar data.
- Evidence: the tile and option that carry the decision, and where it shows.

## W4. Fill and density [G]

- 20: No hole of more than 32 px beyond the frame between tiles or above a strip; empty space inside tiles within the limits of `spacing-sizing`; the height within the budget of the type; small readings folded into cards or a strip.
- 10: One hole, or a height up to 30% over the budget.
- 0: Several holes, a band of lone numbers, or a height more than 30% over the budget.
- Evidence: spacing measurements, board height divided by viewport height.

## W5. Claim and copy [G]

- 20: The title or the focal caption states the finding or the job. A focal card whose change and baseline state the finding needs no caption. A caption, if any, stays true and gives a fact that they do not give: a live claim (`options.claim` of a KPI), for example about a target. The job of the page goes in the title. No sentence appears twice. Tile titles do not repeat the page scope. Headline figures are short.
- 10: One lapse from that list.
- 0: A generic title ("Dashboard", "Overview"), meta text as the focal caption, a repeated note, or a typed finding that the next data change can make false ("Revenue up 46.9%", "Revenue is growing").
- A typed figure or a typed direction never earns points here. Ask for a live claim, never for a number in a label or a title.
- Evidence: the quoted text and its tile.

## Boring signals

List each one you see, by id, with its evidence. Each signal lowers the criterion in brackets.

- B1 Equal cards for unequal content (W1, W2).
- B2 Four equal charts in a 2x2 grid (W1).
- B3 One size and one emphasis on every tile (W2). One surface for all tiles is right.
- B4 Bare KPIs alone in a wide band (W4).
- B5 The same scope or period suffix on every tile title (W5).
- B6 A text block under the title that pushes the first tile down (W4).
- B7 A repeated sentence or note (W5).
- B8 A plain lead chart when the data names an event (W3).
- B9 An eyebrow on every tile (W5).
- B10 A filler tile: a status card, score or fact grid that the request did not ask for (W4).

## Faults that limit impact to 60

A reader sees these faults at once. With one of them the tool lowers the impact to 60, whatever the five criteria give. Do not lower it yourself. Look for each one in every image. Name the tile and the fault.

- F1 A card that shows a label and no content.
- F2 A word about the inside of the system in a title, label or heading, such as storage, database, fallback or API, that the user did not write for this tile.
- F3 A line or a bar that falls only because the last period is not over, without a mark for it. A hollow point without a line to it, or a light bar with an outline, with a text such as "Dec so far" is the mark, and then it is no fault. A `stacked_area` has only the text in its legend as its mark: no fault either. A bar of its own series for that period, with a name such as "so far" in the legend, is the mark too.
- F4 A text that contradicts a number on the page.
- F5 Raw codes or raw names, such as "US-AL" or "this_month", where the reader expects words.
- F6 Two formats for the same kind of value in one tile, such as "$1.2M" and "$1,204,332".
- F7 A large blank area in the first screen.
- F8 A heading with nothing under it.
- F9 A chart or a number without the name of what is measured, such as the title "Regions, same days last month" over bars of revenue.

The first three facts: say which three facts a reader reads first, and whether they are the right ones for the request. If they are not, lower W1.

## Too loud

The opposite failure also lowers W1: glow or gradients set by the page (tile options or page CSS, including `::part()` rules) on more than one tile, more than one hero tile, more than 6 series colours, colour used without a meaning. The host theme's own surface paint does not count.

## Calibration

Read from its spec, image and parity record, the Ultraviolet demo page meets the 20-point description of each criterion (see the reference test in the brain v2 plan). Confirm this with two reviewer scores before you set the bar. Treat a change under 5 points as noise until two calibration reviews give a better number.

## Sources

- frontend-design (Apache 2.0). ideas only, no copied text
- ai-slop-audit (MIT, ungspirit, RealMrHex, Damola Akinleye and Guidance Studio, as recorded for its source ideas). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
