<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Tiles

A tile is a web component that shows data on a page. The module ships built-in tiles, and any module can add its own tile. The engine sizes each tile from the sizes that the tile claims. The exact claim, inputs and sizes are in the [tile contract](../contracts/tile.md).

## Built-in tiles

| Type | What it shows | Data input |
| --- | --- | --- |
| `text` | A short text in a fixed set of Markdown and HTML tags. It shows no pictures. | `record` |
| `kpi` | One number, with an optional earlier value, change and small trend line. | `scalar` or `record` |
| `stats` | A row of labelled numbers, for example a summary strip. | `record` |
| `control.select` | A choice that sets a page parameter. | `options` |
| `chart` | Bars, a line, a pie, a doughnut, a polar area or a radar, drawn with Chart.js. | `series` or `category` |
| `chart.echarts` | Lines, areas, bars, stacked bars, a doughnut, stacked areas and a ring, drawn with ECharts. | `series`, `category` or `scalar` |
| `table` | Any frame as a table. | `table`, `category` or `series` |
| `artifact` | An artifact, or an installed web component of another module. | none, or a record |

The agent sees `chart.echarts` only when the host sets `kickside.dashboards:echarts_tiles` to `true`. A page that a person writes can use it in any case.

## Common options

- `label` sets the title of a tile.
- `emphasis` on the tile is `hero`, `default` or `quiet`. A hero chart takes the accent colour of the theme.
- `format` is `number`, `compact` or `percent`. `compact` shows `2.88M` for 2876912, and `percent` shows a ratio of 0.458 as `45.8%`.
- `currency` takes an ISO code, for example `USD`, and `decimals` fixes the number of decimals. Without them, a number shows at most two decimals.

## Charts

`chart` maps `fields.x`, one or more `fields.y` and an optional `fields.series`. Its `kind` is `bar`, `line`, `pie`, `doughnut`, `polarArea` or `radar`.

- Bars of one measure show their value at the end of each bar for at most 12 names. `show_values: true` shows the values also for more names, and `show_values: false` hides them.
- A pie, a doughnut or a polar area of one measure shows exact values beside the legend, and their total, with `size: "values"`. It needs a height of 360 px.
- `compare` names the series of an earlier period, which is drawn in a quiet tone of the present one. `show_change` shows the change of each pair of bars, and `good_direction` says whether up or down is good.
- `tones` maps category names to `good`, `warning`, `bad`, `neutral` or `info`, with the same colours as the status chips of a table.
- `order` sets the order of the x names.

On a date axis, the last month, week or day that is not over yet is drawn open. A line ends before a hollow point with a text such as "Dec so far", and a bar is light with an outline. A series that has a value only in that period, for example a series named "so far" beside "actual" and "projected", keeps its look, because its own name marks it. Set `open_period: false` for values that are complete at once, such as a stock level.

`chart.echarts` has the kinds `line`, `area`, `bar` (the default), `stacked_bar`, `doughnut`, `stacked_area` and `ring`. Use it for uneven dates, stacked bars, many series or a click that filters the page. Bind its `select` event through `on` to set a page parameter from `x` or `series`. A `ring` shows one part of a known total from one row with the fields `value` and `total`. For lines and areas, `missing: "zero"` fills absent days with zero. Use it only for counts and sums, never for averages, rates or levels. The host must also declare `wippy-swiss/echarts`, as the [quick start](quick-start.md) shows.

## Tables

A table shows any frame. `column_formats` sets the look of a column, for example `{ "format": "status", "tones": { "Waiting": "warning" } }` for chips, or `"date"` and `"datetime"` with `style: "compact"`. `narrow_columns` names one to four columns that stay when the tile is narrower than 480 px, and a button shows the rest. A cue above the table names the rows and columns that are out of sight.

## Artifact tiles

An `artifact` tile shows one of these targets:

| Target | Options | Data input `main` |
| --- | --- | --- |
| A fixed artifact | `artifact_id` and `artifact_type` | none |
| An artifact from a page parameter | `artifact_id: { "$param": "name" }` and `artifact_type` | none |
| An artifact from data | `artifact_type`, without `artifact_id` or `tag` | a record with `artifact_id` |
| An installed component | `tag`, with optional `props` | an optional record with `props` |

`artifact_type` is `page` or `component`. `tag` names an installed web component of another module. A props object must fit within 16 KiB. A page with an artifact tile needs the consent of the person when an agent builds it, because the component may change data.

## Sizes and the board

Each tile claims its sizes, and the engine builds the layout from the claims. The board has the widths 640, 1024 and 1440 px, and the smallest board is 364 px wide. By default each row takes the height of its content in the browser, at every width and after every change of the data. The frame of a tile adds 44 px of width and 68 px of height to the claimed size, for the margins, the inner padding and the footer of 24 px.

Section 5 of the tile contract gives the claims of each built-in tile and the rules of the layout.

## Style a tile

Each built-in tile sets `part` names on its main inner elements and reads style variables that start with `--dash-`. The CSS of one page can style a part, for example `[data-tile-name="revenue"] dash-kpi::part(value)`. The catalogue lists the parts and the variables of each tile. The [page CSS contract](../contracts/page-css.md) lists the selectors and the refused rules.

## Add a tile from another module

A tile is a web component with a `view.component` entry. Its `meta.implements` claims `kickside.dashboards:tile`, and the claim gives the tile type, its version, inputs, fields, options, events and sizes. The engine checks every page against the claims, so a page cannot bind a field that a tile does not have.

A tile can use the npm package `@kickside/dashboards-tile-helper` for reads, refresh, live updates, actions and its states. The package ships inside the module. To use it in another repository, take it from the installed or packed module:

```text
wippy artifacts materialize <dashboards.wapp> kickside.dashboards:tile_helper_fs --root <tile-package>/.wippy
```

Then add `"@kickside/dashboards-tile-helper": "*"` to the dependencies and `"workspaces": ["./.wippy/npm/@*/*"]` to the `package.json` of the tile package. Section 8 of the tile contract lists the checks that a tile must pass.
