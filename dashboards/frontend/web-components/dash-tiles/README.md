<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Built-in dashboard tiles

Each tile has a Vue view, a TypeScript custom element entry and a claim in
`src/components/_index.yaml` at the repository root. Build through `make.bat build`
on Windows or `make build` on other systems. The build writes the committed
bundles under `static/wc/dash-tiles`.

## ECharts tile

The `chart.echarts` tile uses the `dash-echarts` tag. Dashboards depends on
`wippy-swiss/echarts`, which supplies `<wippy-echarts>`.
The tile loads it with `loadByTagName('wippy-echarts')`.

Use `chart` for simple category charts, pie, polar area or radar. Use
`chart.echarts` for time series with uneven dates, stacked bars, many series
or click to filter.

Bind `main` to a series or category frame. Set `fields.x` to the dimension and
`fields.y` to one measure name or a list of names. Optional `fields.series`
pivots each key into a column per measure. As in `chart`, a repeated x and series
pair uses the last row. Without a series field, rows and frame columns stay in
their original order. Date and time fields use a time axis. A missing date or
time coordinate reports `format_mismatch` for the x field, because the row
cannot be plotted at a time coordinate. Rows are never silently discarded.
Missing category coordinates use `No <field>`, for example `No region`, and missing measures stay gaps.

Line and area plots fill missing calendar days between the first and last `date`
with null measures and use `connectNulls: false`. At most 1,000 missing days are
filled per chart. Beyond that limit, one null marker per gap breaks the line
without expanding every day. Only the plot receives generated rows.
Exact values, selection events and the screen reader table keep observed
rows only, including observed null measures. Daily plots sort by date and map
clicks back to the original row. Bars need no fill on a time axis.
`time` and `datetime` fields stay unfilled because they do not declare a sampling
interval. Inferring daily or hourly readings would change their meaning.
Line and area series with fewer than 60 observed numeric readings show a 6 px
symbol for every reading. Denser series show symbols for readings with nulls
on both sides, including an absent neighbour at an endpoint.

Cartesian plots use fixed grid bounds and a fixed value-label width, so filtering
does not move the plot. The legend retains series seen during the tile's lifetime.
Filtered-out series have empty data and appear unselected, so viewers can see
what the filter removed. Restoring a series selects it again. Date-based charts
show the first and last observed date in locale-formatted subtext; the element
supplies its theme text colour.

`options.kind` accepts `line`, `area`, `bar`, `stacked_bar` and `doughnut`. It
defaults to `bar`. `options.label` sets the visible title, element accessible name
and table caption. Without a label, these use the measure names followed by
`by` and the x field name. Time-axis bars have a minimum width of 4 px and a
maximum width of 28 px.
Each doughnut measure uses a separate ring, and its slices use category colours.

Chart.js and ECharts keep the first palette slot assigned to each series
across filters and refreshes. Both also keep slots for doughnut categories.
After eight slots, assignments wrap to slot 1.

One name has one slot on the whole page. A series name (a value of
`fields.series`) or a doughnut slice label takes the same slot in every
`dash-chart` and `dash-echarts` tile of the page, so "Hotel" is not teal in one
chart and blue in another. The rule is in `src/lib/page-colors.ts`:

- A chart takes part when it has two or more such names. A chart with one
  series, or with several measures (`fields.y` with more than one name), keeps
  its own slots.
- The charts are taken in document order, also across shadow roots. Within a
  chart, the order of the data counts.
- The slots are worked out once for the whole page. The names are taken in page
  order, chart by chart. A name takes the lowest slot that no neighbour uses.
  Its neighbours are the names that share a chart with it, in any chart of the
  page, and that have a slot already. The first chart of a page therefore takes
  the slots 1, 2, 3 in its own order, as a chart alone does. Then every chart
  takes the slots of the page. With at most eight names on the page, every name
  has one slot and no chart has a slot twice.
- Only when all eight slots belong to neighbours does a name repeat a slot (the
  one that its charts use least). A chart with at most eight names then
  gives a local slot to the later one of two names that look the same: the lowest
  slot that no name of the chart uses. The local slot belongs to that chart only.
  A chart with more names than slots wraps.
- A name keeps its slot while a filter hides it. A chart that leaves the page
  gives up its names.
- When an earlier chart gets its data later, the slots of the later charts can
  change once. A chart whose slots do not change is not drawn again.
- The state is on the document under `Symbol.for('kickside.dashboards.name-colors')`,
  so the two bundles share it. A chart on a page alone looks as before.

Tone colours, the quiet colour of an earlier period and the open period colour
keep their precedence. The legend, the bars, the slices and the `palette`
attribute of `<wippy-echarts>` use the same slot.

Explicit tile colours take precedence. For each slot, the tile tries
`--dash-chart-N`, then `--wippy-chart-N`, then the theme token for that slot.
The theme order is `--p-primary-color`, `--p-accent-color`, `--p-info-color`,
`--p-success-color`, `--p-warn-color`, `--p-help-color`,
`--p-primary-active-color` and `--p-accent-active-color`. Each engine uses its
own hex palette as the last fallback. Slot 1 tries `--dash-chart-accent` and
`--dash-hero-accent` before the slot tokens.

The tiles update resolved palette colours on theme events and observed changes.
There is no polling timer.
Area fills use a vertical JSON
gradient. The element supplies theme text, font and grid colours, shadow-root
tooltips and its default ARIA support.

A chart click emits the tile event `select` with `{ x, series, value }`, so page
`on` rules can use the same click-to-filter bindings as `chart`. The hidden
screen reader table and selection event preserve exact decimal text, including
an optional `+` or `-` sign. Values outside the finite float range retain their
exact text, with a null plotting value. Plotting converts decimals to JavaScript
numbers, so chart geometry and tooltips can round large values or underflow
small values to zero. JSON options use the element's safe `$format` markers.
Date fields use `date` for the tooltip header and axis pointer label. Timestamp
fields (`time`) use `datetime`. Axis labels use short time templates, value axis
labels use `compact`, and tooltip values use `number`. The host element must
support these markers. Display formatting does not change event or table values.

The tile helper handles data loading, empty data and errors. Failure to load
the host element reports `plotter_unavailable`. An element `chart-error` reports
`chart_error` through the tile helper, and `chart-rendered` clears that failure.
The Lua harness verifies the claim. Browser rendering, theme changes and actual
element clicks need a host running the `wippy-swiss/echarts` dependency.

## Text tile

The `text` tile (`dash-text`) draws a text from `fields.text` through
`<wippy-markdown>`. If the element is not available, it draws plain text.

`options.label` is drawn above the text, in a `<p class="dash-text__label"
part="label">` that looks like the label of `dash-kpi`. It uses
`--dash-tile-title-size`, `--dash-tile-title-color` and
`--dash-tile-title-weight`; `--dash-text-label-color` sets only the colour of
this label. Without a label, nothing changes. A text that starts with a heading
equal to the label (compared without case, Markdown marks and closing punctuation)
does not get a second heading: the label is not drawn.

`options.size` is not a tile option. The claim accepts `default` and `note`, but
only the layout reads it, to reserve less height for a note. The tile draws the
same for both.

One short text under a label is drawn larger, as the statement of the page. A
text is a statement when `options.label` is set and the text has at most 220
characters and one paragraph, with no list, heading, quote, code, table or other
Markdown block. A short text without a label (a caption, or a title such as
"Dates in UTC") keeps the size of body text, and so does a long text. The size
is 1.5 times the body size and follows the width of the tile: 1.3 below 240 px,
1.7 from 480 px, 1.85 from 720 px (container query on `tile`). The line height
is 1.4 and the line length is limited to 32 times the font size. The text stands
directly under the label with a gap of 0.5 rem, as the number of a KPI does.
`--dash-text-size` of the author wins, in the plain text and, where the browser
divides lengths in `calc()`, also in the Markdown text. The renderer takes the
size from `--p-font-body-scale` and `--p-font-body-line-height`, which the tile
sets on the Markdown container. The first paragraph of the renderer has a top
margin of its own, which the tile takes back so that the gap stays 0.5 rem.

The layout claim (`src/claims.lua`, `text_height`) uses the same rule and the
same width steps. It reserves the label row and the lines of the statement. If
the text is not known (data from a point), a labelled tile reserves the label
and two lines of a statement.
