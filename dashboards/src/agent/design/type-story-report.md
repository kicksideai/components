<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Build a story report: one finding, its evidence, and its context, read in about 5 seconds at the top.

1. [Story] Lead with one focal element: a focal KPI with its claim and baselines, or one lead chart. Read `hierarchy-focal` for sizes.

2. [Story] The change and the baseline of the focal KPI state the finding: "↑ 37.0%, same days last month: $2.10M". Add a live claim only when it gives a fact that the change and the baseline do not give, for example a target: `options.claim` with `fields.previous` as the target, `{ up: "Target reached", down: "Below the target", flat: "Target reached" }` and `baseline_label: "Target"`. The tile shows the text for the current sign, so the claim stays true after each data change. "Ahead of last month" beside the baseline "Same days last month" says nothing new and is not exact: the check warns `claim_repeats`. A claim that compares names the same basis as the baseline: "Ahead of the same days last month". Keep each text to at most 6 words or 40 characters. A typed finding such as "Revenue up 46.9%" or "Revenue is growing" is false at a later data change: do not write it in a title, label or caption. Without a previous value, name the job of the page in the title. "Selected model scope, equal 90-day periods" is meta text: put it in the subtitle or the notes.

3. [Story] Put the evidence next to the claim: the lead chart beside or directly below the focal element, never after the support cards.

4. [Story] Fold small readings. Support cards carry 2 to 4 secondary figures (prior value, rate or unit cost, share). Peer totals from one data point go in one stats strip. Do not leave a bare KPI alone in a wide band.

5. [Story] Keep notes short and near the claim (rail bottom or after the evidence). Show each sentence once.

6. [Story] Height: about 8 tiles in at most 1.6 screens in the wide desktop layout. A page with more tiles may be taller when its charts and tables stand side by side. Read `spacing-sizing` rule 7.

## Valid structures

Pick one. The Ultraviolet page is one example of structure A, not the default.

A. Rail beside evidence. `compose_layout` with `story_rail`. The rail (292 px today) holds the focal KPI and the notes. The lead chart gets the first analysis row alone; the other evidence follows in the analysis rows. Support cards, if any, and the strip come after. Use it when the finding has notes and no table. Example: the Ultraviolet demo page (focal "+38%" at 109 px, a lead area chart with one marker, a second chart beside a ring, 3 support tiles, an 8-reading strip, 1,384 px tall at 1440). Copy its idea, not its counts.

B. Hero band on top. `bands` with the focal KPI and one context tile in `story` (at most 2 per row), then the lead chart alone in the first analysis row, then pairs. Use it when the page has a table, or when the claim needs the full width to read.

C. Chart-led. No focal KPI. The lead chart has hero emphasis, a marker on the named event, and its total as a `[kpi_id, chart_id]` pair or in `side`. Use it when the story is a change over time and the single number is less telling than the shape.

D. Two findings (after engine task E5 "weights" or with `rows`). Two `[kpi, chart]` pairs side by side at equal weight, then one shared support band. Use it only when the request names two findings of equal weight. Name the tie in the claim.

## Phone order

Focal, lead chart, other evidence, support, strip, notes. This is the composer's order for A and B today.

## Sources

- frontend-design (Apache 2.0). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
