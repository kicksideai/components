<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Tile interface `kickside.dashboards:tile`

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

This contract replaces the tile descriptor of version 0.0.1 (registry entries of type `kickside.dashboards.tile`) and its size fields `min_size` and `default_size`. It builds on the dashboards specification v6.9, sections 5.4, 6, 8.1, 8.2, 8.7, 13 and Appendix A. Where it differs from the specification, section 10 says so.

## 1. What a tile is

A tile is a web component that draws one part of a dashboard page. The board, the `dashboard-layout` component, places the tile, sets its attributes and draws its frame. The tile reads its own data through the URLs that the board gives it, and it reports its state through events. Any module can ship tiles. The built-in tiles use this same interface, so each built-in tile is also a working example.

A tile author writes the rendering. The tile helper package `@kickside/dashboards-tile-helper`, shipped inside `kickside/dashboards`, handles the protocol: attributes, data reads, slow results, refresh, live signals, actions, events and the size container (section 5.4).

## 2. The claim

A component claims the interface in its own `view.component` registry entry, under `meta.implements`. A bundle that builds several tags has one entry, and one claim, per tag.

```yaml
- name: status-list
  kind: registry.entry
  meta:
    type: view.component
    name: status-list
    tag_name: example-status-list
    url: /app/example/wc/status-list
    entry_point: index.js
    implements:
      - interface: kickside.dashboards:tile
        version: 1.0.0
        descriptor:
          tile: example.status_list
          tile_version: 1.0.0
          title: Status list
          description: Users and their current status. Use it for a short list of people or items that each have one state.
          inputs:
            main:
              shape: table
          fields:
            name:   { input: main, role: dimension, types: [string] }
            status: { input: main, role: dimension, types: [string] }
          options_schema:
            type: object
            additionalProperties: false
            properties:
              show_offline: { type: boolean, default: true }
          params: []
          events:
            select:
              type: object
              required: [name]
              properties:
                name: { type: string }
          actions:
            set_status:
              description: Sets the status of one user.
              args:
                type: object
                required: [name, status]
                properties:
                  name: { type: string }
                  status: { enum: [online, away, offline] }
          default_data:
            main: { point: example.status:list, args: {} }
          default_actions:
            set_status: example.status:set
          size:
            fit: any
            height: { min: 160, preferred: 320, max: 640 }
          examples:
            main:
              schema: kickside.dashboard_frame
              fields:
                - { name: name, type: string, role: dimension, nullable: false }
                - { name: status, type: string, role: dimension, nullable: false }
              rows: [["Ada", "online"], ["Linus", "away"]]
```

A page tile that uses this claim can be as short as `"status": { "type": "example.status_list" }`. The engine then adds the default point to the page's `data` as `{ "kind": "function", "ref": "example.status:list", "args": {} }`, under the tile id, or under `<tile id>_<input>` when that name is taken. It reuses a page point that already has the same `ref` and `args`, and it adds the default action the same way. The slots `name` and `status` map to the data fields of the same names (section 4.2).

A page can still declare its own point, with its own arguments, and set the field mapping and the options. The page grammar is unchanged: points and their arguments are declared in the page's `data`, and a tile names a point by its page-local name.

```json
{ "params": {
    "team": { "type": "string", "label": "Team", "default": "core" } },
  "data": {
    "team_status": { "kind": "function", "ref": "example.status:by_team",
                     "args": { "team": { "$param": "team" } } } },
  "tiles": {
    "status": { "type": "example.status_list",
                "data": { "main": "team_status" },
                "fields": { "name": "member", "status": "state" },
                "options": { "show_offline": false } } } }
```

### 2.1 Descriptor fields

| Field | Required | Meaning |
|---|---|---|
| `tile` | yes | The tile type that a page names. Built-in types include `chart` and `chart.echarts`. A plugin type starts with the module's namespace, such as `example.status_list`. |
| `tile_version` | yes | The implementation version, as `major.minor.patch` (section 2.3). This is separate from the claim's `version`, which is the version of this interface. |
| `title` | yes | A short name for people. |
| `description` | yes | What the tile shows and when to use it, in at most 300 characters. Agents choose tiles by this text. |
| `inputs` | yes | The data the tile needs, one entry per input (section 4.1). A tile with no data has one input with shape `none`. |
| `fields` | no | The slots that a page maps to data field names (section 4.2). |
| `options_schema` | yes | JSON Schema of the tile's options. `{ type: object }` when the tile has none. |
| `params` | no | Page arguments that the tile reads directly. |
| `events` | yes | Map from event name to the JSON Schema of its detail. The tile emits them through `tile-event`. `{}` when it emits none. |
| `actions` | no | Actions the tile can call, with the arguments it sends (section 6). |
| `default_data` | no | Map from input name to `{ point, args }`: the point and argument values used when a page names no point. A plain string is short for a point with no arguments. An argument value is a fixed value or `{ "$param": "<name>" }`, and the argument `query` can hold a parameter inside (data point contract section 4.1.1). |
| `default_actions` | no | Map from action name to the action declaration used when a page names none. |
| `size` | yes | The sizes the tile accepts (section 5). |
| `stream` | no | Present only for a tile that takes pushed data (section 7). |
| `examples` | yes, for every input whose shape is not `none` | Sample data for each input. Preview, the conformance tests and the catalogue use it. |
| `state_display` | no | The tile's default for how states show while old data exists (section 4.4). |
| `draws_states` | no | `true` when the tile draws its states itself instead of the board (section 4.4). Default `false`. |
| `refreshing` | no | `frame` (default) uses a progress overlay and dims retained data during an update. `self` lets the tile draw updating feedback without taking over initial loading, errors, empty or denied states. |

The board sets `refreshing="true"` while retained data is being updated, including a computing result, and `refreshing="false"` otherwise. The attribute changes without a new request or read. A tile that claims `refreshing: self` can declare a `refreshing` string prop and use it, or use the helper's existing `status` and `hasData` refs. Its updating UI must preserve the allocated content size. The frame suppresses its progress bar, update mark and dimming for that claim. Existing `draws_states: true` claims retain control of all reported states.

Frame update indicators, including those on inline controls, are absolutely positioned. They never enter normal layout flow. Report refresh controls use the top right of the tile, appear on hover or focus within the tile, and stay visible without hover. Built-in title rows reserve `--dash-tile-action-space`; custom tiles should reserve that inherited inline-end space beside their title or first content row. The footer remains allocated at its original height.

### 2.2 Claim rules

- A claim names the interface and a `version` whose major number is 1. A claim for another major version is left out of the catalogue with a diagnostic.
- An invalid claim is left out of the catalogue with a diagnostic that names the component and the field. It never stops other tiles from loading.
- The module that ships the component owns its claim.
- The engine reads claims from registry metadata only. Claims in `package.json`, checks at build time and the check that registry and bundled metadata agree wait for Web Host build work.

### 2.3 Implementation versions

The specification (sections 8.1 and 13) versions a tile's implementation separately from the interface. A browser cannot load two implementations of one tag, so a breaking change of a tile ships under a new tag, such as `dash-chart-v2`.

- A tile is identified by `tile` and the major number of `tile_version`. At most one installed claim may have a given `tile` and major number. When two do, both are left out, with a diagnostic that names both components.
- Two majors of one tile can be installed at the same time, as two claims on two tags. A new page, and the catalogue that agents read, use the highest installed major.
- When a page is published, the engine stores for each tile its `tile`, its major number and the full `tile_version` that it was validated with.
- When a page is shown, the engine uses the installed claim with the stored `tile` and major number, whatever its minor and patch numbers. A page made with major 1 keeps using the major 1 tag after major 2 is installed.
- When no installed claim has the stored major number, the tile shows an incompatibility error.

## 3. Attributes and events

The tile's side of the protocol is the one in specification section 8.2. This contract adds one attribute, `size-class`.

| Attribute | Content |
|---|---|
| `tile-id` | The tile's id in the page. |
| `request-id` | A new id for each configuration. The board sets it last. |
| `data-sources` | JSON. Map from input name to `{ url, args, live, epoch?, refresh? }`. `live` holds the input's real-time settings: `refresh_ms`, `signal` and `subscribe` (real-time contract section 8). `epoch` rises when an action asked the input to read again. `refresh` rises when a viewer pressed a refresh control (section 4.6). |
| `actions` | JSON. Map from the tile's action name to `{ url, confirm, allowed, params? }`. `params` is present for an action with `tile_context: true`: the current values of the page parameters that the tile's inputs use. The tile sends it with its `tile-id` as `tile` (data point contract section 6.1). The tile helper does this. |
| `fields` | JSON. Map from slot name to a data field name, or to a list of names for a slot that takes several. |
| `options` | JSON. Valid against `options_schema`. |
| `params` | JSON. Current values of the page arguments that the tile declares. |
| `event-bindings` | This optional JSON map links event names to distinct `$event` field names their compiled `on` rules read. The board collects every field from each rule's `set` assignments. It skips events without event field assignments. Examples include `{ "select": ["series"] }`, `{ "select": ["x"] }` or `{ "select": ["x", "series"] }`. Absent or empty maps keep chart data tables text only. |
| `mode` | `view` or `edit`. |
| `size-class` | `compact`, `medium` or `expanded` (section 5.4). New in this contract. |
| `state-display` | JSON. The effective state display preference (section 4.4). Set only on a tile whose claim has `draws_states: true`. New in this contract. |

Encoding:
- Every attribute is a string. Object attributes hold JSON text.
- A missing key in a JSON object means null. The runtime's JSON encoder cannot write null inside an object, so the server leaves such keys out.
- An absent object attribute means `{}`.
- A change of `size-class` alone does not change `request-id`.

`event-bindings` is advisory metadata, sent before `request-id`. It does not change event handling or stored page specifications. Existing tiles can ignore it, and older boards can omit it. When `select` reads only `series`, charts offer one "Filter by <series>" button in each series column header. When it reads only `x`, they offer one "Filter by <x>" button in each row header. Rules reading both fields use a button per observed cell. Reading another field such as `value` also requires cell actions to preserve that field. Grouped buttons emit the full `select` detail of the first observed cell of the series or row, including its exact decimal value. Missing cells have no button. Their data table is visually hidden until a button has focus. Escape returns focus to the chart, and leaving the table hides it again.

Events are unchanged from specification section 8.2. Both are `CustomEvent` with `bubbles: true` and `composed: true`.
- `render-state`: `{ request_id, status, has_data, error?, computed_at?, data_as_of?, data_as_of_basis?, updated_at?, live?, source_title?, stale?, completeness?, warnings?, missing_inputs? }`. Version 0.0.11 adds `data_as_of_basis` and `warnings` (data point contract section 4.2); the frame's footer uses them for its label and the refresh tooltip. It also adds `updated_at` and `live`. `updated_at` is the time at which the tile last got its data. The helper sends it when a source gave an own data time, because that time can be much older than the read. `live` tells whether messages arrive on every subscription of the tile, and it is missing for a tile without one. The status is `loading`, `refreshing`, `computing`, `ready`, `empty`, `denied` or `error`. New in this contract: the status `refreshing`; `has_data`, which is `true` while the tile shows data from an earlier read; and `missing_inputs`, the names of optional inputs that were denied or failed (section 4.1). The board decides how to show a state from `status` and `has_data` (section 4.4).
- `tile-event`: `{ request_id, name, detail }` for each event that the claim declares. The name `action-done` is reserved for the tile helper.

## 4. The data the tile needs

### 4.1 Inputs

```yaml
inputs:
  main:
    shape: [series, category]   # one shape name, or a list of accepted shapes
  trend:
    shape: series
    required: false             # true when left out
    description: Optional trend line under the number.
```

The shapes are those of specification section 6.1.
- `scalar`, `series`, `category`, `table` and `options` use the table frame `kickside.dashboard_frame` (specification section 6.2).
- `record` is one JSON object.
- `schema` is data of the tile's own format. The input then also gives `schema`, a JSON Schema of that data.
- `none` means no data. The input gets no entry in `data-sources` and needs no example.

The data point contract defines the frame, the read endpoint and the result envelope in full. Each input is read through its own URL from `data-sources`, so a slow input does not hold up the others.

The tile's state follows its required inputs only:
- The tile's `render-state` status comes from its required inputs, as in specification section 8.2.
- An optional input that is absent, still computing, empty, denied or failed does not change that status. The tile draws without it, and the helper keeps reading it.
- When an optional input has data that its source calls partial, `render-state` sets `completeness` to `partial`.
- When an optional input is denied or failed, `render-state` sets `completeness` to `partial` and lists the input in `missing_inputs`, and the board's frame shows which input is missing.

### 4.2 Fields

A slot is a name that the tile draws from, such as a chart's `x`. A page maps each slot to a field of the data, for example `fields: { x: month, y: [sales] }`. The claim says what each slot accepts.

```yaml
fields:
  x:      { input: main, role: dimension, types: [date, time, number, string] }
  y:      { input: main, role: measure, types: [number, decimal], multiple: true }
  series: { input: main, role: dimension, types: [string], required: false }
```

| Key | Meaning |
|---|---|
| `input` | The input the slot reads. |
| `role` | `dimension` or `measure`, as in the frame. Left out for a `record` input. |
| `types` | The frame field types the slot accepts. |
| `multiple` | `true` when the slot takes a list of field names. Default `false`. |
| `required` | Default `true`. |

A slot that a page leaves unmapped maps to the data field with the same name, when the data has one. So a plugin that ships its own point only needs to name its fields after its slots.

Slots of the built-in tiles:

| Tile | Input shape | Slots |
|---|---|---|
| `kpi` | `scalar` | `value` (measure, number or decimal) |
| `control.select` | `options` | `value` (dimension), `label` (dimension, string, optional) |
| `chart` | `series` or `category` | `x` (dimension), `y` (measures, multiple), `series` (dimension, string, optional) |
| `chart.echarts` | `series`, `category` or `scalar` | Charts require `x` and `y`, with optional `series`; ring requires measures `value` and `total`. |
| `table` | `table`, `category` or `series` | `columns` (any role and type, multiple, optional: all fields when left out) |

Both chart tiles accept an optional `options.tones` map, such as `{ "Active": "good", "Waiting": "warning" }`. Use the same values and tones as the table chips. The chart resolves the same `--dash-status-*` hooks and theme palettes at run time. Without a hook, a bar or a slice takes a stronger shade than the text of a chip, with a contrast of at least 3:1 to the card.

Use `x` values for pie, doughnut and polar area charts and for the bars of one measure without a series field. Use `series` values for other Cartesian charts. For an ECharts ring, use its `x` value or `value_label` if it has no category. The ring track keeps its theme colour. Values without a tone use the chart palette.

A chart of a present and an earlier period shows the present one strong and the earlier one quiet. Name the earlier series in `options.compare`: a measure of `fields.y`, or a value of `fields.series`, for example `{ "kind": "bar", "compare": "last_month" }`. Exactly two series need no option when one name has the word `this` or `current` and the other `last` or `previous`. The earlier series takes a quiet tone of the colour of the present one, with a contrast of at least 3:1 against the card, or a thin outline where the colour itself is too near to the card. Its line is dashed and 2 px wide, with a contrast of about 4:1 against the card, beside 3 px for the present one. The mark of a dashed line in the legend is a short dashed line. It works for `bar` and `line` of `chart` and for `bar`, `line` and `area` of `chart.echarts`. A tone of `options.tones` comes first, and a name that the data does not have changes nothing.

Bars of such a pair that lie down show the change of each pair at the end of the longer bar: `↑ 12.0%`, written as in the chip of a number card, or `new` when the earlier value is missing or zero. A group without a name, such as `No region`, has no change. A percentage changes in points. The text is quiet, and it has the bad colour when the change goes against `options.good_direction` (default `up`). A period that is not over has no change. `options.show_change` is on for at most 12 names; `true` turns it on for more names, and `false` turns it off.

Bars of one measure show their value at the end of each bar, lying or standing, in the number style of the chart. `options.show_values` is on for at most 12 names; `true` turns it on for more names, and `false` turns it off. A negative bar has its value on the other side of the zero line. Stacked bars, bars of several series and `chart.echarts` bars on a time axis have no values. When one text has no room beside the next one, or takes more than 40 % of the plot of lying bars, the chart shows none.

Set a date column to `{ format = "date", style = "compact" }` or a timestamp column to
`{ format = "datetime", style = "compact" }` in `options.column_formats`. The table shows
a short month and day in the viewer's locale. When the dates of a column lie in more than
one calendar year, every date of that column shows its year. Timestamps use UTC and add 24-hour time as
`HH:MM`. Each compact value stays on one line. The accessible text and export retain
the original value. Missing and unrecognized values keep their usual display.

**Number style.** Every tile that shows numbers takes the same three options. They stand in `options` of `kpi`, `chart` and `chart.echarts`, in each entry of `kpi` `details` and of `stats` `items`, and in `column_formats.<field>` of `table`.

| Option | Meaning |
| --- | --- |
| `format` | `number` (default), `compact` or `percent`. `compact` shows `2876912` as `2.88M`, with three significant digits, and leaves a number below 10,000 whole (`7,384`). `percent` takes a ratio: `0.458` shows as `45.8%`. |
| `currency` | An ISO code such as `USD`: `$2.88M`. It takes the place of `prefix`. |
| `decimals` | Fixed decimals, 0 to 6. The default is at most 2, and 1 for `percent`. |

- The language of the viewer sets the separators, the letters and the place of the currency sign.
- A number never loses its full value: a shortened number has it in its `title`, and the data table of a chart shows it.
- The full value of a `number` that is not an integer has at most 15 significant digits, so the noise of float arithmetic does not show: `0.1 + 0.2` shows as `0.3`. A value that needs more digits comes as a `decimal` text, which keeps every digit.
- A small number never reads as zero. A value below 0.1 shows two significant digits.
- The numbers of one table column have equal decimals. A value too small for the last digit shows as `<0.01`.
- A `compact` table column has one style. When its largest value is 100,000 or more, thousands have no decimal and millions have one: `$229K`, `$100K`, `$2.9M`. Below that the column shows full numbers: `85,612`. `decimals` sets other decimals.
- The `compact` readings of one unit in a `stats` strip, and the readings in the legend of a round chart with their total, follow the same rule. A reading below 1,000 keeps its own decimals.
- In `kpi` the style also covers the baseline and the `{value}` and `{previous}` of a claim. The baseline has the decimals of the main number: `$2.88M` against `$2.10M`. When the main number is not shortened and one of the two is below 100, both have the decimals that both need: `2.0` against `0.6`.
- `chart` has one format for the axis and the tooltip, so a compact axis has a compact tooltip with up to two decimals. `chart.echarts` has a compact axis unless `format` is `number` or `percent`. Its tooltip shows the number in full with up to two decimals, and the axis shows the currency (`$400K`). The zero of an axis with a currency has the currency too in both tiles: `$0`, or `$0.00` when the other labels show cents.
- Each label of a value axis has the decimals that its step needs, also when `decimals` asks for fewer: `$2.50`, `$1.5M`. So a label always names the value of its line, and no two labels are equal.
- A tooltip shows more decimals when a value would read as zero: `0.004` beside `12`. One limit stays: with `format: percent`, the tooltip of `chart.echarts` has one decimal.

A `kpi` number stays on one line. When it is wider than the card, the tile makes it smaller until it fits, also after a live change.

Use `options.narrow_columns` to keep a table readable on a phone. It lists one to four fields, in order. When the tile is narrower than 480 px and its columns do not fit at 128 px each, the table shows the listed columns only, and a button in the caption opens the others (`Show 3 more columns`). The open table scrolls sideways. A listed field that the table does not show is an `invalid_spec` error when `fields.columns` names the columns, and has no effect otherwise. Without the option, a narrow table scrolls sideways when its columns do not fit.

In a tile narrower than 480 px, numbers, dates, status chips and yes-or-no values stand on one line, and their columns take only that width. A long heading of such a column takes two lines. The columns of text share the rest, and each keeps room for its longest word (up to 16 characters). When 48 px or less are missing, the columns move closer together. When more than 8 px stay out of sight, the table scrolls sideways and shows its cue.

Use `options.column_formats` to show status chips in selected table columns. Map each field name to a format and a map of cell values to tones.

```yaml
options:
  column_formats:
    status:
      format: status
      tones:
        Ready: good
        Waiting: warning
        Failed: bad
```

Each format needs a nonempty `tones` map. Allowed tones are `good`, `warning`, `bad`, `neutral` and `info`. The table shows values absent from the map with the neutral tone. The chip displays the original cell text on one line and adds a decorative dot. In a tile narrower than 480 px a chip is at most about 16 characters wide. A longer text ends with an ellipsis and stands in full in the title. The format does not change the source value. Null cells keep the usual missing-value display.

A boolean cell shows `Yes` or `No`, also in a chip. Its `tones` can use the keys `true` and `false` or `Yes` and `No`.

An empty name on an axis, in a legend and in the first column of a table says what is missing: `No region` for the field `region`. A field name of one letter gives `Not set`. Null and an empty text are both empty. A column that has both keeps them apart as `No region` and `No region (blank)` in a chart. A click on the group of the empty text gives the empty text of the data. A table column is a dimension when its field has `role: dimension`, or no role and no number type. Every other empty table cell shows a quiet dash, and a screen reader hears `Not set`. Use `fields.columns` to select and order the columns.
| `text` | `record` | `text` (string) |
| `artifact` | `record`, optional (`none` before version 0.0.3) | none: it reads the record fields `artifact_id` and `props` (section 4.5) |

Use `chart` for simple category charts, pie, polar area or radar. Use `chart.echarts` for time series with uneven dates, stacked bars, many series or click to filter. Date and time dimensions keep their spacing on a time axis, except weekly date readings, which use observed week-start categories. Its `options.kind` accepts `line`, `area`, `bar`, `stacked_bar`, `doughnut`, `stacked_area` or `ring` and defaults to `bar`. `options.label` sets the visible title, accessible name and screen reader table caption. The hidden table preserves exact decimal values. Cartesian charts and doughnuts emit `select` with `x`, `series` and `value`. In a page spec, bind `on.select.set` to a page parameter with `{"$event":"x"}` or `{"$event":"series"}`. BuildDashboard's `click_sets` shortcut binds either chart's `x` to the named filter. The ECharts value can be a number or exact decimal text.

Both chart tiles use wrapping HTML legends outside the horizontal plot scroller. Legend height is deducted before allocating the remaining plot height. Chart.js reserves its consumer's fixed 200 px plot minimum; ECharts keeps a 96 px plot minimum. Both start with a 320 px minimum and preferred content height, including legend space. The narrow round-chart claim below adjusts that height. Smaller hand-written slots and unusually large legends scroll in the TileRoot instead of clipping the canvas or legend. Chart text uses the tile host's computed body font and refreshes on theme changes. Weekly date captions, axis labels and axis-pointer tooltip headings say "Week of" followed by the supplied start date; exact table coordinates and select payloads keep the original date.

An axis of names shows every label, in both chart tiles. The tile takes the first form that fits: one line, up to three lines, horizontal bars (`bar` and `stacked_bar` with at least 22 px of height for each name), or labels turned by 45 degrees. Names of times are never turned: where every label is a month, a weekday, a quarter, a week or a clock time, the last form shows only each second or third label, as many as fit side by side, and the tooltip names every point. Turned labels take 20 px each, so a chart with many names scrolls sideways. In a row with the height of its content, a bar chart with at most 40 names asks for the height at which its bars lie down, so its names turn only at a fixed height. A name that is still too long ends with an ellipsis, and the tooltip, the data table and the `select` event keep the full name. The tooltip of `chart` has one line for the name, so a very long name can be wider than the chart. Dates and evenly rising numbers (hours, years) can leave out labels.

An axis of dates that the data sends as text shows `Dec 15` or `Dec 15, 15:42`. The text may have `T` or a space, seconds or none, and a zone or none; the clock time stays as it is for every viewer, in both chart tiles. A field of the type `time` differs: `chart` shows the clock time of the data, and `chart.echarts` has a time axis in the time zone of the viewer. A compact date column of `table` reads the same forms. A monthly axis names its points `Jan 2025` in the language of the viewer, in both chart tiles. An axis is monthly when every `x` is a month (`2025-01`), when the `x` values are first days of at least two months (`2025-01-01`), or when a date field has `grain: "month"`. The `select` event and the data table keep the value of the data. The lines of `chart` are monotone curves: they go through each point and show no high or low that the data does not have.

`glow` defaults to false. On line and area it adds a 2 px stroke with 12 px glow using `$seriesColor` at alpha 0.6. A single glowing area uses `$seriesGradient` from alpha 0.35 to zero. Other areas use a 0.28-opacity fill. `stacked_area` uses one smooth stacked line per series key (monotone, so it never goes past a point), a 0.35-opacity fill and a bottom legend. Ribbons use the same time axis, `missing` handling, date range, stable palette indices and keyboard filter table as the other Cartesian kinds.

For Cartesian kinds (`line`, `area`, `bar`, `stacked_bar`, `stacked_area`), `missing` defaults to `"gap"`. Date fields use `grain: "day"` by default; select `"week"` for seven-day readings or `"month"` for calendar months. Monthly fills anchor to the preceding observation and clamp at month end. With `"zero"`, absent series cells and missing intervals inside the observed range become zero in the chart, select payload and accessible table. Explicit source nulls remain null. Expansion caps at 1,000 missing intervals per chart. Beyond that cap, gaps stay gaps even in zero mode, and generated gap markers are excluded from selections and the table. Use zero only for counts and sums (messages, calls, tokens, revenue), never averages, rates, levels or balances.

Set `missing: "observed"` to keep only supplied dates, without inserting zeroes or gap markers. For twelve weekly readings, `{ "kind": "stacked_area", "grain": "week", "missing": "zero" }` keeps twelve rows and continuous ribbons when all weeks are present. `{ "kind": "stacked_area", "missing": "observed" }` also preserves those twelve rows, including when their dates are irregular. Datetimes are always irregular observations.

`annotations` accepts up to 32 `{x, label}` entries on Cartesian charts. Each draws one dashed ECharts `markLine` across the value axis, with a label of up to 80 characters. The line is vertical, or horizontal when the bars lie down. Time axes accept date or timestamp text, or milliseconds; category axes accept a category name. Example: `{ "annotations": [{ "x": "2026-10-15", "label": "Illustrative timing" }] }`. Put caveats such as "Illustrative timing, not evidence of a cause" in nearby narrative text. The option contains no functions. Date axes request five tick divisions with a minimum interval of one day, preserving visible bounds and the value axis zero baseline.

`ring` reads one row with measure fields `value` and `total`, mapped by name by default. A scalar frame is accepted. It requires `total > 0` and `0 <= value <= total`; invalid data reports `format_mismatch`. The centre shows the rounded locale percentage and optional `caption`; a share that would round to 0% or 100% shows as `<1%` or `>99%`. A smaller line below shows the locale value and total with optional `value_label` and `total_label`, for example `384 active / 480 licensed`. The accessible table contains value, total and percentage. The value uses `$seriesColor`. The remainder uses the resolved border token and has no hover emphasis, tooltip or legend entry. Ring emits no select event.

With `missing: "gap"`, line, area and stacked area plots insert null markers for up to 1,000 missing intervals at the declared grain. If the total exceeds that limit, each missing interval run gets one null marker instead. Both paths break lines at missing intervals and exclude generated rows from selections and the hidden table. With `missing: "zero"`, generated rows contain zero and participate in selections and the table up to the same cap. Beyond the cap, gaps remain null markers in the plot and are excluded from selections and the table.

The ECharts tile loads the facade CSS alongside theme configuration and PrimeVue CSS. It resolves semantic text, muted text, border and surface tokens in that root, supplies them on the nested element host, and refreshes explicit axis, grid, tooltip and ring-track option colors after theme/configuration or stylesheet changes. The series palette remains owned by the element and page theme.

Dashboards depends on `wippy-swiss/echarts` (0.3.0 or later) for `chart.echarts`, which renders through `<wippy-echarts>`. The tile uses only the documented option markers (`$format`, `$seriesColor`, `$seriesGradient`, `$themeColor`).

Doughnut and ring plots fit within a 160 px square below 280 px of chart content width.
From 280 through 320 px, they fit within a 200 px square.
The legend stays below the plot, and so does the total of a pie or a polar area. These chart kinds prefer a 320 px tile width
and retain the height allowance for readings. Below 280 px, their minimum and preferred height claims decrease by 40 px.

A `doughnut` of one measure shows its total in the middle, in both chart tiles, in the number format of the tile. A unit that is a word stands in the caption below the number ("Total tickets"); a short one stays with the number. A long total gets smaller to fit. There is no total for `format: "percent"`, for a measure with `additive: false` or when a part has no value, unless `size: "values"` asks for it.

A last period that is not over shows as open. A chart finds it when the x value is a month, a week or a day that contains today (UTC), or the name of the present month or weekday in the series of the present period. A name alone does not tell its year, so a single series of month names stays as it is. Such a line ends before the open period, because a line down to an unfinished value looks like a fall. A hollow point in the colour of the series stands at the value, with a text such as `Dec so far` above it, beside it or below it. The text never leaves the plot and never covers a line. When there is no free place near the point, the legend row has the text. The last bar has a light fill and an outline, and the legend row has its text. A series that has a value only in the open period, such as `so far` beside `actual` and `projected`, already names it, so it stays as it is. The trend line of a `kpi` ends in the same way, and its text is the last label below the line, for example `Dec 15 so far` in place of `Dec 15`. `options.open_period: false` turns this off, for example `{ "kind": "line", "open_period": false }` for a stock level, which is complete at once. A `stacked_area` gets the text only.

The slices of a `pie`, `doughnut` or `polarArea` and the bars of a chart whose names are all severities or priorities stand from the worst to the least: `urgent` or `critical`, `high`, `medium` or `normal`, `low`, then an empty name. Case does not matter. Bars of one measure without a series field also take a tone: bad (red) for `urgent` and `critical`, warning (orange) for `high`, a quiet blue-grey for `medium` and `normal`, and neutral (light grey) for `low`. So the eye finds the urgent bar first, also when the normal one is the tallest. The colours of `options.tones` stay with their names and win, but `info` on a `medium` or `normal` severity is also the quiet blue-grey. Other names keep the order of the data point.

`options.order` sets another order, for example `{ "kind": "bar", "order": ["West", "East"] }`. Names that it leaves out follow in the order of the data. The series keep their colours and their places in the legend. A time axis ignores the option.

For `chart`, `options.size: "values"` keeps exact category readings beside the legend and a total within the same figure. Use one measure with no series and kind `pie`, `doughnut` or `polarArea`; other combinations report `invalid_options`. `options.unit` gives the unit of the total, including its leading space, and applies to every legend reading. Decimal strings and their sum retain every digit. A null cell makes the total unknown. The values variant claims 240 px minimum width and 360 px minimum height for a short four-category legend, including the existing 200 px Chart.js plot minimum. More categories or longer labels need more height. The default chart claim is 320 px high before the narrow doughnut adjustment. Exact tables and selection events are unchanged.

### 4.3 Checks

When a page is published, each check ends as `pass`, `fail` or `unavailable`. `fail` stops the publish. `unavailable` means the engine cannot prove the check before real data exists. The publish then goes ahead, the result lists each `unavailable` check, and the check after each read decides. An `unavailable` check never counts as a pass.

At publish:
- Every required slot is mapped, by the page or by name.
- For a standard shape, each mapped field exists in the point's described output (`describe`) with an accepted type and role. When the point describes no output, the check is `unavailable`.
- For `shape: schema`, the point's output schema must equal the input's schema after normalization: keys sorted, local `$ref` expanded, and `title`, `description` and `examples` removed. When they differ, the check is `unavailable`. The engine does not try to prove that one JSON Schema accepts everything that another accepts.

After each read, the engine checks the data against every tile on the page that reads this point. The read endpoint is scoped to the page, so the engine knows those tiles.
- For a standard shape, it checks the frame against each tile's mapped slots. A mismatch is a data error that names the tile, the slot and the field. The shape check of 0.0.1 (`src/shape.lua`) does not know the mapping, so version 0.0.2 adds it.
- For `shape: schema`, it validates the data against each tile's input `schema`. A mismatch is a data error that names the tile, the input and the failing path.

### 4.4 Showing states

A tile should accept its status and a preference for how to show it, such as "show the old data while loading" or "replace it with the status".

The tile helper tracks each tile's status:

| Status | When |
|---|---|
| `loading` | The first read, with no data yet. |
| `refreshing` | A new read while data is on screen: a timed refresh, a signal or a new argument value. |
| `computing` | The engine answered with a slow result (data point contract section 4.4). |
| `ready`, `empty` | The data arrived. |
| `error` | The read failed. |
| `denied` | The viewer may not see the data. |

While old data is on screen, a page can choose for each tile how the states `refreshing`, `computing` and `error` show:
- `keep`: the old data stays, with a small mark that says what is happening, such as "Updating", "Computing" or "Could not refresh, showing data from 12:04".
- `replace`: a status panel replaces the data until the read ends.

The frame uses a fixed progress overlay and lightly dimmed retained content for updates, including when the older `state_display` preference says `replace`. It does not add updating text to the footer or inline-control layout. The `refreshing: self` claim disables those frame update indicators. Initial loading and error preferences still use the rules below, and tiles with `draws_states: true` continue to receive the original preference.

```json
"tiles": { "sales": { "type": "chart", "state_display": { "refreshing": "keep", "computing": "replace", "error": "keep" } } }
```

The rules:
- Each of the three states is set on its own. For each one, the value comes from the page's tile first, then from the claim's `state_display`, then from the default `keep`, as specification sections 7.2 and 7.3 require ("If a last good result exists, the tile shows it, marked stale").
- The preference applies only while old data is on screen (`has_data` is `true`). Without old data, `loading`, `computing` and `error` always show a status panel.
- `denied` always replaces the data, so that no data stays visible to a viewer who may not see it. The tile helper also drops the data it holds.
- By default, the board draws the mark and the panel inside the tile's frame, so states look the same on every tile (specification section 8.4).
- A tile that draws its states itself sets `draws_states: true` in its claim. The board then draws nothing over it, sets its `state-display` attribute, and the tile helper gives the tile code its status, whether old data exists, and the last error. Such a tile must follow the preference: the conformance test checks each status with `keep` and with `replace`.
- More values can be added later without a new major version, because a tile treats an unknown value as `keep`.

### 4.5 The artifact tile

A generic viewer tile shows an artifact by its id, or an installed web component of another module with props. It is a built-in tile of type `artifact`. It can follow a page parameter or a data point. It has one optional data input `main`, of shape `record` (section 4.1), which is left out when the page binds nothing to it.

```json
"tiles": {
  "report": { "type": "artifact", "options": { "artifact_id": "5f1c...", "artifact_type": "page" } },
  "picker": { "type": "artifact", "options": { "tag": "wc-thread-picker", "props": { "thread-id": "42", "readonly": true } } },
  "chosen": { "type": "artifact", "options": { "artifact_id": { "$param": "report" }, "artifact_type": "page" } },
  "thread": { "type": "artifact", "options": { "tag": "wc-thread-picker", "props": { "thread-id": { "$param": "thread" }, "readonly": true } } },
  "latest": { "type": "artifact", "options": { "artifact_type": "page" }, "data": { "main": "latest_report" } } }
```

| Option | Meaning |
|---|---|
| `artifact_id` and `artifact_type` | Show this artifact. `artifact_type` is `page` or `component`. `artifact_id` is a text, or `{ "$param": "<name>" }`. |
| `tag` and `props` | Show this installed web component, with these props. The tag cannot be one of the dashboards' own components (the tiles, the board and the page view). Publish refuses such a tag. The tile shows `invalid_options` with the field `tag`. A prop name cannot start with `on`, and it cannot be `style`, `allowed-tags`, `allowed-attributes`, `data-sources` or `actions`, in any case. Publish refuses such a name. The tile leaves it out on a stored page and when data gives it. With the tag `wippy-markdown`, the tile itself sets the tags and attributes of the text tile. A top-level value of `props` is a JSON value, or `{ "$param": "<name>" }`. |

The record of the data input `main` has two fields, both optional: `artifact_id` (a text) and `props` (an object).

**Precedence.** `artifact_id` has exactly one source: the fixed text of the option, its `$param` marker, or the record field. A record `artifact_id` beside an option `artifact_id` (fixed or marker), or beside a `tag`, is `invalid_options` with the field `artifact_id`. A record that is the source and has no non-empty text `artifact_id` is `invalid_options` too. A marker whose parameter has no value leaves the tile empty, for `artifact_id` and for a prop alike (the empty state, no error, no component loaded). For a `tag`, the fixed `options.props` form the base layer. The tile replaces each top-level `$param` value with the parameter's value. Then the record's `props` replace base keys one by one at the top level. The tile replaces nested values in full and never merges them. A record `props` beside an artifact id is `invalid_options` with the field `props`.

The target comes from exactly one of these:

| Target | Options | Data input `main` |
|---|---|---|
| a fixed artifact | `artifact_id` and `artifact_type` | none |
| an artifact from a parameter | `artifact_id` as `{ "$param": ... }` and `artifact_type` | none |
| an artifact from the data | `artifact_type` only (no `artifact_id`, no `tag`) | set; its record field `artifact_id` gives the id |
| an installed component | `tag`, and `props` | optional; its record field `props` gives the props |

- A tile uses either `artifact_id` or `tag`, not both. The `artifact_id` may be fixed, a parameter or the record field. A fixed or parameter `artifact_id` target cannot bind `main`. Publish rejects option `props` for every artifact-id source, including the record.
- An object whose sole key is `$param` is a parameter marker. An empty or non-string marker name is refused. The marker must name a declared page parameter. Artifact-id parameters accept `select` and `string`. Prop parameters accept `select`, `string`, `number`, `boolean` and `date`. Page parameters hold single values, so a whole `props` object cannot come from a parameter. Only the top-level values of `props` are bound. Nested markers stay literal JSON.
- **Who resolves.** The tile replaces each marker with the current value of the parameter, which the board sends in the tile's `params` attribute (the engine lists the parameters that the options use in the tile's `params`). A parameter without a value leaves the tile empty. When a parameter changes, only the inputs whose `args` use it read again (section 4.1 and the data point contract); an artifact that takes everything from parameters reads nothing.
- **Where each rule is checked.** At publish, the engine checks the target source, fixed values, markers and parameter types. It checks that `tag` names an installed component and counts the 16 KiB props limit with markers present. After each read, a record field `artifact_id` must be non-empty text. Record `props` must encode as a JSON object, including `{}` for an explicitly empty object. An empty array `[]` is refused. Record `props` is allowed only for a tag target. Read validation counts the merged props against 16 KiB. Each record key replaces the whole top-level value of the same key in option `props`, and other option keys stay. Nested values are replaced whole. The tile checks values from parameters and the record again, with the same rules.
- **`invalid_options`.** A value that breaks a rule shows the tile state `error` with `error.code = invalid_options` and `error.field` (the option or record field). Read validation failures answer HTTP 200 with state `failed`, code `invalid_options`, `input: "main"` and `field`. The input `main` is optional, so the tile helper keeps it out of the tile's status. For a tag target, the artifact tile promotes only `invalid_options` from `main` to a tile error through the helper's local failure API. Other failures keep optional-input behaviour. When the record supplies the target, the artifact tile promotes every input failure to a tile error.
- For an artifact id, the tile renders the Web Host's `<w-artifact>` element with `id` and `type` (`artifact_type: component` maps to the Host's `type="artifact"`, `page` to `type="page"`). The Host supplies sign-in, the API proxy and the theme, so the shown artifact behaves as it does anywhere else in the app. The element's `url` mode is never reachable through tile options.
- For a tag, the tile loads the installed component by its tag through the Host's component loader (`loadByTagName`) and sets `props` as its attributes. `<w-artifact>` has no tag or props mode.
- At publish, the engine checks that `tag` names an installed `view.component` entry outside the namespace `kickside.dashboards.components`, and that `props` is a JSON object of at most 16 KiB. It cannot check that an artifact id exists, so a missing artifact shows an error in the tile when the page is viewed.
- `props` may take single values from page parameters and the whole object from the data input `main`. Before version 0.0.3 they were fixed in the page.
- The shown code is installed application code, trusted as specification section 8.3 says, and it runs with the viewer's own rights.
- **The shown component may change data.** It can call any API that the viewer may use, as soon as it loads, without a dashboard action. The dashboard's action rules (confirmation, the action log, repeated-call protection and limits) do not cover those calls. So the engine treats an `artifact` tile like a tile with actions: an agent publishes a page with one only with `confirmed: true`, after the user agreed in the chat (discovery contract section 4).

Its size claim is `fit: any`.

### 4.6 Refresh

Every viewer who may see a page can refresh a tile or the whole page. No right is needed beyond the right to view the page.

- **A control on each tile.** The board's frame of each tile has a refresh control (`data-tile-refresh`, accessible name "Refresh <tile label>"). It refreshes every input of that tile.
- **A control for the page.** The board has one page control (`data-page-refresh`, name "Refresh page"). It refreshes every input of every tile of the page, once. It makes exactly one read for each input of each tile.
- **With or without the token.** A refresh of an input that shows `computing` sends the operation token and follows the running operation, so no second run starts (data point contract section 4.4). A refresh of an input in any other state reads again with the current page parameters and no token.
- **The wire.** The board raises the number `refresh` in the input's `data-sources` entry (section 3). The tile helper treats a higher `refresh` as one refresh request of that input. It is separate from `epoch`, which an action raises and which starts a new read with no token. The helper's `refresh(input?)` (`useTile`) is the same request for tile code.
- **The limit.** A refresh is an ordinary read. It obeys the read limit of the data point contract (section 4.3) and shows the error state with the code `rate_limited` when the limit is reached.
- A timed refresh (`refresh_ms` of a point) is not a control and does not change.

### 4.7 Surface and names

These tile settings are stored in the page spec. They are optional. A page without them is valid and renders as before.

| Field | Rule |
|---|---|
| `surface` | It names a declared surface type (discovery contract, "Surface types"). The core declares `card` and `plain`. Hosts can add more. Omission means `card`. Undeclared names trigger `invalid_spec`. The message lists declared names. Header controls can specify it without effect. It is independent of `emphasis` and leaves size claims, slot sizes and breakpoints unchanged. |
| `name` | A readable CSS name matches `^[a-z][a-z0-9-]{0,40}$`. The limit is 41 characters, the length of an id. So you can also set the default name of any id. Absent means the tile id with each `_` written as `-`. The names of the tiles of one page, set or by default, must differ. The engine refuses a clash with `invalid_spec` and names both tiles. A change of the name does not change the tile id. The validation does not write a default name into the stored spec. |

The page has the same optional `name` (same form, not unique across pages). Its default is the page id with each `_` written as `-`.

The compiled props of a tile carry `name` (the effective name). They carry `surface` (the stored name) and `surface_base` (`card` or `plain`, the core drawing that the type starts from) only when the stored tile has `surface`. A stored name that is not declared any more compiles with `surface_base: "card"` and does not fail the page view; the next publish of that page is refused until the name is declared again or changed. The compiled props of the page carry `name`.

Version 0.0.4 accepts and ignores an unknown key on a page or a tile. A page that holds `surface` or `name` therefore stores and opens there as it did before, and it is drawn without them. The reverse also holds: another writer can store a page with a tile `name` or a `surface` key that the new rules refuse (a name of the wrong form, a name that equals the default name of another tile, a surface that is not declared). The page view keeps working for such a page. The new rules apply to it at its next publish, and that publish is refused until the key is changed. The engine has no version-aware validation.

When the registry cannot be read during a publish validation, a tile with `surface` is refused with the code `internal` and a message that says so; the page view then draws each stored surface as a card.

## 5. Sizes

### 5.1 The size claim

```yaml
size:
  fit: wide
  width:  { min: 480, preferred: 900 }
  height: { min: 240, preferred: 400, max: 800 }
  full_width: false
  size_classes: { medium: 640, expanded: 1000 }
```

| Field | Required | Meaning |
|---|---|---|
| `fit` | yes | One word that says what kind of space the tile wants: `small`, `any`, `wide` or `full`. It sets the defaults of the other fields (section 5.2). |
| `width.min` | from `fit` | The narrowest content width at which the tile may share a row with other tiles. |
| `width.preferred` | from `fit` | The tile's weight when it shares a row, and its size in the catalogue. |
| `width.max` | from `fit` | The widest useful content width. `false` means no limit. |
| `height.min`, `height.preferred`, `height.max` | from `fit` | The height of the tile's content. |
| `full_width` | from `fit` | `true` means the tile is always alone on its row. |
| `size_classes` | no | The content widths at which the tile starts to draw differently (section 5.4). The class `compact` always starts at 0. |

All values are CSS pixels of the tile's own content box, the tile element. The board adds its frame (section 5.6).

An author writes `fit` and only the numbers that differ from the preset. An override merges by key: a claim that sets only `height.preferred` keeps the preset's `height.min` and `height.max`. To remove a preset's limit, set it to `false`, for example `width: { max: false }`. (Not `null`: the Wippy registry drops null values from entry metadata, so a `null` would silently keep the preset's limit.) The checks in section 8 apply to the merged result.

### 5.2 Presets

| `fit` | Use it for | Width min / preferred / max | Height min / preferred / max | `full_width` |
|---|---|---|---|---|
| `small` | One number, a dropdown, a status | 160 / 240 / 480 | 96 / 140 / 240 | false |
| `any` | Charts, notes, short lists | 240 / 480 / null | 180 / 320 / 640 | false |
| `wide` | Tables, timelines | 480 / 900 / null | 240 / 400 / 800 | false |
| `full` | Page headers, workflow run trees | 480 / 960 / null | 240 / 480 / 960 | true |

### 5.3 Claims of the built-in tiles

| Tile | `fit` | Overrides | `size_classes` |
|---|---|---|---|
| `kpi` | `small` | height 140 / 140 / 140 | none |
| `stats` | `any` | width min 160, preferred 960; height 96 / 140 / 640 | none |
| `control.select` | `small` | height 96 / 96 / 96 | none |
| `chart` | `any` | `width.preferred` 640; height 320 / 320 / 640 | medium 480, expanded 800 |
| `chart.echarts` | `any` | `width.preferred` 640; height 320 / 320 / 640 | medium 480, expanded 800 |
| `table` | `wide` | none | medium 640, expanded 1000 |
| `text` | `any` | width min 160, preferred 360; height 96 / 160 / 480 | none |
| `artifact` | `any` | none | none |
| Demo workflow run tree (plugin) | `full` | none | medium 640: an outline below 640 px, the full tree above |

The `control.select` claim of 96 px holds the tile's content: 12 px padding, a 21 px label, a 6 px gap, the 40 px control and 12 px padding, 91 px in all, which leaves 5 px to spare. A place that is smaller anyway scrolls inside the tile (section 5.5). That happens when a page carries its own layout with a slot height below the claim plus `frame.y` (96 + 68 = 164 px): the engine's own layouts add `frame.y`, a hand-written one does not. Controls named in `header.controls` occupy the header instead and must be omitted from rows and every layout.

Headers with inline controls show the active selection summary beside the control label, without a reserved summary row. The summary retains option labels and Clear all, and it does not change header height. Headers without inline controls keep the existing selection controls.

Header controls use the normal mounting, request-id, state and event lifecycle, but render without a Card, frame padding or per-control footer. Ready selects reserve only the label and field height, 68 px. Loading, denied, error and retry feedback remain inline, and page refresh includes their inputs.

`control.select` adds one null reset choice. `options.all_label` names it, for example `All models` (default `All`). Omit the select parameter's default for one null reset state shared by first load, All, Clear and Clear all. An unknown empty-string current value uses the reset label instead of creating a blank fallback option. An explicit empty-string option with a visible label remains a real option. Other non-null defaults retain their declared meaning. Null select values never produce chips.

The select's `change` event carries `{value, label}`. After each options read it emits `options` with `{options: [{value, label}]}` under its current request-id. The board accepts labels only from a current `control.select` bound to a parameter. Stored values, restored path values, chart-selected values and point arguments retain their IDs. Selection chips resolve labels from the same options. Stale or malformed announcements are ignored.

KPI options are optional. `label` names the reading. `eyebrow` adds a short uppercase line above the label, for example the period. A card without a `label` shows the eyebrow as its label. `prefix` and `unit` surround the number, and `signed: true` adds a plus sign for positive values. `caption` adds an explanation below the reading. `size` selects `hero`, `support`, `default` or `compact`. Use `{ "size": "support", "prefix": "$" }` for a secondary value targeting 48 px, reducing toward 32 px in narrow containers. The hero uses tabular figures and the theme heading font. The board supplies a 112 px font cap, reduced to 92 px below 1024 px board width and 90 px below 640 px. `hero_size` optionally lowers the cap (32 to 112 px). A narrower board never increases the font, even when a tile moves from a narrow rail to a full row. A standalone tile defaults to 90 px. The text below a hero number stays small, so that the number leads: the change, the baseline line and the caption or claim are 16 px in a tile of 350 px and 18 px from 560 px on. The free height goes to the trend line. Paired baseline readings target 30 px, reducing toward 20 px in narrow containers. Supporting readings form two columns, stacking below 480 px tile width for hero baselines.

A reading adds a narrow nonbreaking space when the affix touches the number with a letter. Keep any space supplied in the options. Symbols such as `%`, `$` and `€` stay tight. The unit `B` stays tight as the billions symbol (`2.48B`). The seconds unit `s` is spaced (`1.2 s`). The main KPI number and its affixes stay on one line.

Map `fields.previous` to add a delta pill and baseline line. The delta is `(value - previous) / abs(previous) * 100`, with one decimal below 100 % (`↑ 37.0%`) and none from 100 % (`↑ 130%`). The arrow shows the direction, so the number has no sign. A reading that is a percentage itself (`format: "percent"` or `unit: "%"`) shows the difference in percentage points: `↑ 0.5 pts`, and a screen reader says "up 0.5 percentage points". `good_direction: up` (default) or `down` sets the semantic colour. Equal values are neutral. A null baseline shows "Change unavailable" while retaining the baseline reading, and so does a zero baseline, except for a change in points. `baseline_label` replaces "Previous".

`claim` states the finding of a KPI and stays true when the data changes. It is `{ up, down, flat }`, three texts of 1 to 80 characters, and it needs `fields.previous`. The tile shows the text for the sign of `value - previous` in place of `caption`, and keeps the delta chip. The claim names the meaning and the chip has the number, so a good claim does not repeat the number: `{ up: "Ahead of last month", down: "Behind last month", flat: "Level with last month" }`. Placeholders are optional. The tile fills `{delta}` (the change of the chip without `+` or `-`, for example `37.0%` or `0.5 pts`), `{value}` and `{previous}` (with `prefix` and `unit`). Another placeholder is an `invalid_spec` error. When there is no change to state (no value, no baseline, or a zero baseline for a change in percent), the tile shows `caption`, or nothing. The KPI claims height for its longest text.

A KPI takes an optional second input `trend`: a `series` or `category` frame with one measure, for example the last twelve months. Bind it as `data: { main: {...}, trend: { point: "app:revenue_by_month" } }`. The card draws it as a small line with a light area below the value, as wide as the content of the card, without an axis and with a mark on the last point. `options.trend_label` names the line in a small text above it, for example `Revenue per day, this month`; without it the text is the name of the measure (`net_revenue` as "Net revenue"). The first and the last `x` value stand below the line, and a date reads `Dec 1`, as in a compact date column. The line has the first chart colour. `fields.trend_x` and `fields.trend_y` name the fields; without them the tile takes the first field that is no number and the first other number. Dates run from the earliest to the latest one, and names keep the order of the data. A missing value breaks the line. A screen reader gets one text, such as "Trend of 12 months, from $3.3M to $2.9M", in the number style of the card. In a `hero` or `support` card the line fills the free height, with at least 72 px in a `hero` and 48 px in a `support` card. In other cards it is 48 px high and stands at the lower edge, so the lines of a row of cards end at one height. The number never waits for the trend. A trend that is denied, fails or has another shape leaves the card without the line, and the tile reports partial content. Fewer than two readings draw no line. Use a trend for the lead figure and for at most three more cards.

KPI accepts a scalar frame or one record. Tile-level `details` (or `options.details`) adds up to eight readings below the main value, each `{field, label, unit?, prefix?, format?, currency?, decimals?, previous?, good_direction?}` from the same input. `previous` names the field with the earlier reading and adds the change as a small chip, for example `{ "field": "orders", "label": "Orders", "previous": "orders_before" }`. Tile normalization passes the list through the existing options channel.

A number card of about 720 px and more with details or a trend has two zones: the number, the change and the caption on the left, the details above the trend line on the right. Without a trend, the details of a `hero` card stand at the middle of the number, or at its top when they are taller, with readings up to 28 px and labels of 13 px. In a narrower card they stand below the number. The details stand in one row when they fit (three from about 420 px), else in rows without a single last cell. In one column, each label shares a line with its number.

Claims may provide `size_variants`, a map from `options.size` values to complete size claims. The tile claim resolver selects the variant before row layout. KPI hero claims minimum width 240 px and height 280 / 480 / 960 px. Its reading shrinks with tile width below the font caps. The minimum fits a short reading and caption; dated baseline pairs need more height when they stack in narrow content. Measure the actual copy before reducing a slot. Support claims minimum width 240 px, preferred width 320 px and height 200 / 240 / 640 px. The minimum fits a short supporting reading; comparisons and longer details need measured space. Default claims height 140 / 200 / 640 px and compact 96 / 96 / 480 px. An unconfigured KPI retains 140 / 140 / 140 px. A caption, details list or baseline label without an explicit size selects default. Explicit layouts should leave room for the selected size and content. Arbitrarily long captions or eight supporting readings can require more than the minimum height.

`stats` binds input `main` to one record. Required `options.items` contains one to twelve `{field, label, unit?, prefix?, format?, currency?, decimals?, previous?, good_direction?, tones?}` readings. Items name number, boolean or text fields of the record directly. `format: "status"` shows the value as the chip of a table: `{ "field": "state", "label": "Delivery", "format": "status", "tones": { "On time": "good" } }`. A text without an option for numbers shows as text, in 14 px with a normal weight. A text of more than 20 characters, such as a note of the shift, also takes the free width. On a wide strip of one row, its column is wider and the other items take the width of their content. On a narrower strip, the text takes a whole row. A null reading says "No value", and a boolean says "Yes" or "No". A missing field, or a text in an item with an option for numbers, reports `format_mismatch`. `previous` names the field with the earlier reading, for example `{ field: "revenue", label: "Revenue", previous: "revenue_last_month" }`. It adds the delta chip of the KPI below the value, with the same rules: `good_direction` sets the colour, and a null or zero baseline says "Change unavailable". The earlier reading stands in the title of the chip. `layout: "list"` shows one row for each item, with the label at the left and the value at the right, in the row height and with the lines of a table. Use it beside a table or a chart; it ignores `columns`. Optional `columns` (1 to 12) sets the desktop column count. Below 960 px tile width it is capped at four, and below 480 px it is capped at two. Eight readings can occupy one desktop row without a wrapped last reading or smaller text. Four labelled items with `columns: 4` provide direct kind counts, including token breakdowns. The tile shows each label as written and never adds or changes a scope when the page filters, so a scope must be in the label or in the text next to the tile. `options.label` sets a small heading above the strip. Name a scope that most readings share once, in this heading or in the text next to the tile, and keep it out of the labels. A text may also name the few readings whose scope differs.

`chart.echarts` accepts an optional record input named `context` with a string `text` field. Its plain text appears inside the figure after the plot, with an 8 px margin. Bind the point to the same parameters as the chart when the explanation changes with a filter. Malformed optional context reports partial content through the tile helper. The plot flexes to fill the space left by the title, context and legend. There is no second tile frame for the explanation.

In report-footer mode, tiles without a title omit their per-tile refresh control. Page refresh still reads every input. Titled tiles keep the control beside the title, hidden until tile hover or focus, and visible on devices without hover. Footer metrics remain unchanged.

Cartesian charts with more than 30 x labels keep a 500 px plot minimum. ECharts time axes reserve 24 px per x label when the plot viewport is below 400 px wide and 28 px at 400 px or more. The minimum stays between 200 and 500 px. Fourteen days need 336 px in a 366 px phone column. A narrower tile scrolls the plot horizontally in a keyboard-focusable region with a visible cue. The board does not widen. Round charts use their own sizing rules and do not scroll horizontally. Exact data tables and keyboard selection remain available outside the plot scroll region.

A table claims one static size. Its real width depends on its number of columns, which the claim cannot know. Sizes derived from data are left out of version 1.

### 5.4 One measured box

The board and the tile's CSS must see the same width, so both use one box: the tile element itself.
- The tile element fills its place in the frame and has no padding or border of its own.
- The board measures the tile element's content box with a `ResizeObserver`. It sets `size-class` from that width and the claim's `size_classes`, and it updates the class when the width crosses a threshold. A tile without `size_classes` always gets `compact`.
- The tile helper provides `TileRoot`, a Vue component that the tile renders as its outermost element inside its shadow root. `TileRoot` renders one element with `container: tile / inline-size`, width and height 100%, and no padding, so its width equals the tile element's width. Tile CSS writes rules such as `@container tile (min-width: 640px) { ... }`. A tile that does not use the helper must provide the same element itself.
- Because the container sits inside the tile's own shadow root, these queries do not depend on how a browser resolves containers across shadow roots. Padding goes on elements inside `TileRoot`.

### 5.5 Responsive rules for every tile

- **Container queries only.** A tile and the board respond to the width of their own container, never to the window. Tile code has no `@media` rule on `width`, `height`, `aspect-ratio` or `orientation`. It does not read `window.innerWidth`, `window.innerHeight`, `screen` or `visualViewport`, and it does not call `matchMedia` with any of those features. Media features that describe the user's settings stay allowed: `prefers-color-scheme`, `prefers-reduced-motion`, `pointer` and `forced-colors`.
- **The size class covers what CSS cannot do,** such as moving a chart legend or hiding table columns. CSS can also select on it with `:host([size-class="compact"])`.
- **A resize keeps the tile's state.** A change of `size-class` or of width keeps `request-id`, sends no data read and keeps the same tile element mounted.
- **Every tile works at 320 px.** Alone on its row, a tile renders at any content width from 320 px up. Below its `width.min` it uses its compact drawing: a table scrolls sideways inside the tile, and a tree shows an outline. Below 320 px the page scrolls sideways: the board keeps its canvas at least 320 px plus `frame.x` wide (364 px) and scrolls inside its own box when its container is narrower.
- **Smaller claims must work at their declared width.** `MIN_TILE_WIDTH` is the board's minimum canvas content width for a tile alone on a row, not a lower bound for claims. Tiles that share a row can be narrower than 320 px. A claim may declare a smaller `width.min` only when the tile renders there. Hero KPI supports 240 px content width with a short reading and caption at its 280 px minimum. Dated paired baselines at that width need 360 px of content height. Both allocations have Chromium geometry checks.
- **The tile fills its place.** It does not set its own outer size. Content that is taller than the tile scrolls inside the tile.
- **A scroll box that hides content says so.** The built-in table tile shows one cue below its scroll box, at the lower edge of the table. The cue appears at every width while rows or columns are out of sight. It shows `Scroll to see more rows`, `Scroll horizontally to see all columns`, or one message for both. The cue is one element with the attribute `data-table-scroll-cue`. It is hidden from screen readers in the page flow, and the scroll region names it in `aria-describedby`, so a screen reader reads it once, when the viewer reaches the region. The text names what is still out of sight, in both directions. The scroll box carries `data-table-scroll` while rows are out of sight. The cue turns invisible, and keeps its room, when the viewer has scrolled to the last row and the last column. Inspect mode counts hidden rows with a cue as a soft finding.

### 5.6 The board and the frame

`@wippy-fe/layout` picks the active layout from the width of its own root element, measured with a `ResizeObserver`, not from the window. This was checked in the vendored build of version 0.0.68 (`frontend/web-components/dashboard-layout/vendor/layout/index.js`). A board 600 px wide inside a 1440 px window therefore gets the narrow layout. The board adds no media queries of its own.

The same build turns a slot size of `Nfr` into the CSS `flex: N 1 0`, and a slot's `maxSize` into `max-width` in a row. A layout tree has no gap, so the space between tiles comes from the board's frame.

Board widths:

| Layout | Board width |
|---|---|
| `default` | below 640 px |
| `md` | 640 px to 1023 px |
| `lg` | 1024 px to 1439 px |
| `xl` | 1440 px and more |

The frame around each tile takes a fixed amount of space, which the engine adds to each tile's sizes:
- `frame.x` is 44 px: a 12 px margin and 10 px inner padding on each side, with no border. The margins create 24 px gutters. The extra padding surrounds the tile element and preserves each tile's internal content padding. A tile with 12 px internal padding therefore has a 22 px content inset inside its card.
- `frame.y` is 68 px: the same 44 px plus a fixed 24 px footer, even when there is no metadata. The `full`, `quiet` and `report` footer modes reserve the same space. In the `report` mode a chart, a table, and a KPI with a trend, draw into the footer while the footer has no text, so the content ends at the padding of the card. When a text such as `Stale` appears, the drawing gets 24 px lower and the slot keeps its height. Page `footer: report` omits routine tile timestamps and shows one board update time from the content tile with the oldest read. A tile with the basis `source` counts with the time of its last good read. Header controls are excluded. A content tile with no data leaves the board time out. Each tile keeps its refresh control, source, exact times, the basis of its data time and its warnings in its tooltip and accessible description. Stale, partial, computing and error feedback remain visible.
- The refresh control has an explicit 24 by 24 px hit target, including minimum and maximum dimensions. Its focus ring is inset, so the complete control fits the footer. Metadata uses the same 12 px inner inset as tile content. Frame metrics and stored frame versions are unchanged.
- `frame.padding` is 10 px. Older compiled props without this field retain zero extra padding; their margin is `frame.x / 2`. New props use margin `(frame.x - 2 * frame.padding) / 2`. The tile element's content box remains the size used by claims, warnings and size classes.

The board publishes both values, and the catalogue serves them.

**The height of a row.** `layout.row_height` says where the height of a row comes from. `content` is the default, also for a page that does not name it. `fixed` keeps the stored sizes, for example for a wall display.

With `content`, the board measures each tile in the browser and gives each row the height that its content needs, at each board width and after each data change:
- A text, KPI, stats, select or table tile gets the height of its content plus its frame. The content uses the room of an empty footer, so the card ends at its normal padding, and a footer text such as "Stale" makes the card 24 px higher. A table shows its first 12 rows. A table with more rows scrolls inside, with its cue (section 5.5). An artifact gets the height of its content when it has one.
- A chart fills its place. Its size in px in a vertical group is its preferred height, and without one the claim gives it. The board keeps it between 260 and 420 px. A title, a legend and the smallest plot can ask for more, and so can a bar chart whose names do not fit side by side: it gets the height at which its bars lie down.
- A chart beside shorter tiles, for example a table of five rows, takes the height of the tallest of them, but not less than 260 px or than its own smallest height. So the card of the table has no empty part. This holds when the row has no height of its own: none is stored, or the stored one is the claim of a tile in the row, as the engine writes it. Another stored height, such as `380px`, is the choice of the page and stays. A row of charts alone does not change.
- A row is as high as its tallest column. A column of stacked tiles is as high as the sum of them. When a stack is lower than its row, its charts take the rest. A stack with no chart shares the rest between its tiles.
- A tile that has no data to show gets the height of its message.
- A tile whose content takes the height of its place, such as an artifact with `height: 100%`, has no height of its own. It keeps the stored size, or the height that its claim prefers.

The board uses the stored size, or the minimum of the claim, until a tile has data. Then a row grows at once. It shrinks only for a difference of more than 24 px, or 60 px for a tile of numbers at the same width. A tile that grows again after it shrank, twice in 5 seconds, keeps its larger height until its width changes. When rows above the view change, the board scrolls by the same distance, so the text in view stays in its place. The board element carries `data-row-height` with the mode.

The stored layout does not change. The server checks no height of a page with content rows: its slots have no `height_px`, and only the width can be too small.

New publications store the engine-owned `frame_version: 2` in the page spec before planning layouts. Unversioned stored specs use the legacy frame (`x: 14`, `y: 38`, `padding: 0`). Compilation, props and slot warnings use the stored version's metrics. Reconcile repairs registry entries without changing stored specs or revisions. Republishing selects the current frame version.

### 5.7 What the agent writes, and how the engine builds the layouts

The agent writes rows of tile ids in reading order, and nothing else about layout: no widths, no heights and no board widths. The agent may instead write the layout itself (the last part of this section).

```yaml
rows:
  - [sales, orders, customers, spend]
  - [trend, breakdown]
  - [runs]
```

The agent may mark one tile as the main one in its row, with `{ tile: <id>, emphasis: high }` in place of the plain id. The engine then doubles that tile's weight: wherever this section uses `width.preferred` as a weight, it uses twice the value for that tile. Next to one equal tile, it gets two thirds of the row instead of half. Emphasis changes only the shares, never the minimums and maximums of the claim, and a row may mark at most one tile.

For example, `[{ tile: trend, emphasis: high }, breakdown]` with two `chart` tiles (preferred width 640, minimum 240, `frame.x` 44):
- At `lg` (W = 1024), the slots are 682.7 and 341.3 px, so the content widths are 638.7 and 297.3 px.
- At `md` (W = 640), `breakdown` would get 213.3 minus 44 = 169.3 px, below its minimum of 240, so the row splits into two rows, one chart each.

The engine builds one layout for each board width range. In each range it uses the range's lowest width `W`. Within a range the board only gets wider than `W`, so a row that fits at `W` fits across the whole range.

1. **`default` layout.** One column in plan order. Each tile's slot is `height.preferred + frame.y` high.
2. **`full_width` tiles.** A tile with `full_width` is placed alone on its own row. The tiles before and after it keep their order.
3. **When a row fits.** A row of one tile always fits. A row of several tiles fits when both of these hold:
   - Width: the slots share `W` in proportion to the tiles' `width.preferred`, and every tile's slot minus `frame.x` is at least its `width.min`.
   - Height: the tiles' height ranges overlap, which means the largest `height.min` is no more than the smallest `height.max`.
4. **Splitting a row.** A row that does not fit is split into consecutive rows that each fit. The engine picks the split with the fewest rows. When several splits have that number, it picks the one whose longest row is shortest; when there is still a tie, it puts more tiles in the earlier rows. The engine never reorders tiles and never moves a tile into another of the agent's rows.
5. **Row height.** With content rows (section 5.6) this height is only the first estimate of the board, and the preferred height of a chart. A row of one tile gets that tile's `height.preferred`. A row of several gets the largest `height.preferred` of its tiles, raised to the largest `height.min` and lowered to the smallest `height.max`. The row's slot height adds `frame.y`.
6. **Output.** One panel tree per layout. The rows form a vertical tree, and each row is a nested tree with its height in px. Each slot's size is `<width.preferred>fr`. A slot gets `maxSize` of `width.max + frame.x` when `width.max` is set, and no `minSize`, because step 3 already makes sure of the minimums. The page is as high as the sum of its rows, and the board scrolls it (specification section 5.4).

Because rows are CSS flex rows, a tile that reaches its `maxSize` stops growing, and the other tiles in its row share the rest in proportion to their weights. When every tile in a row has reached its maximum, the rest of the row stays empty on the right. A `full_width` tile is alone and fills its row up to its own `width.max`.

Example, with `frame.x` of 44 px: four `kpi` tiles, two `chart` tiles and a `table`, written as the three rows above.

| Layout | Row 1 | Row 2 | Row 3 |
|---|---|---|---|
| `default` | seven rows, one tile each | | |
| `md` (W = 640) | four kpis would get 160 minus 44 = 116 px, below 160, so two rows of two, each tile 276 px wide and 140 px high | two charts of 276 px, 320 px high | table, 400 px high |
| `lg` (W = 1024) | four kpis of 212 px | two charts of 468 px | table |

A counterexample shows why step 4 counts rows rather than splitting evenly. At W = 1024, six `small` tiles with fixed heights A A A A B B (A = 140, B = 320) give two rows, A A A A and B B, not three.

**A layout that the agent writes.** `BuildDashboard` also takes `layout`, in place of `rows`, for a page that needs columns, for example a narrow column beside a wide area. It is the stored layout format of discovery contract section 8: `breakpoints` (a name and a board width in px, at most 8) and `layouts` (a tree for `default` and a tree for each breakpoint name). A tree node is a group (`direction`, `children`, optional `size`) or a panel (`panel` with a tile id, and `size`, which a page with `row_height: fixed` requires). `layout.row_height` is `content` (the default) or `fixed`. Rows take the height of their content, so the agent chooses only the order, the columns and, for a chart, its preferred height. A `layout` with only `row_height` is a setting beside `rows` or `composition`. The engine does not build anything for such a page. It validates the trees as it does for a hand-written page. Each tree places each tile that is not a header control once. Each tree has at most 8 levels and 200 nodes. The engine also measures the slots (discovery contract section 9). The tree in use at 390 px is `default`, so the agent sets no breakpoint at 390 px or lower. A header control has no place in a tree. Apart from that setting, a page has `rows` or `layout`, not both.

### 5.8 What the catalogue says about size

The catalogue gives each tile one line, generated from its claim. For example:
- `kpi` (small): one number. 240 × 140 px. Shares a row from 160 px.
- `chart` (any): line, bar or pie chart. Prefers 640 × 320 px. Shares a row from 240 px.
- `chart.echarts` (any): uneven dates, stacked bars, many series or click to filter. Prefers 640 × 320 px. Shares a row from 240 px.
- `table` (wide): rows and columns. Prefers 900 × 400 px. Shares a row from 480 px, and scrolls sideways when narrow.

It also tells the agent: put tiles that belong together in one row, in reading order, and leave widths and wrapping to the engine.

### 5.9 Hooks for themes and page CSS

The board draws in a shadow root. A theme and the CSS of one page reach it through the CSS that the facade passes to pages. These attributes and classes are a documented contract. A theme no longer needs the end of the page URL (`data-page-url`) to find a page.

| Hook | On | Value |
|---|---|---|
| `data-page-name` | The board element (`.board`) | The effective page name (section 4.7), when it has the readable form `^[a-z][a-z0-9-]{0,40}$`; otherwise the page id with each `_` written as `-`. |
| `data-page-id` | The board element | The page id. It selects exactly one page and does not change when the name changes. |
| `data-tile-name` | Each tile frame (`.frame`) | The effective tile name, with the same fallback to the tile id. The names of the tiles of one page differ. |
| `data-tile-id` | Each tile frame | The tile id. |
| `data-surface` | Each tile frame | The name of the surface type, which has the form `^[a-z][a-z0-9_]*$` (at most 40 characters, with underscores, as the engine checks it). A tile without a usable `surface` has `card` with the base `card`. |
| `frame--surface-<name>` | Each tile frame | The same name as a class. |
| `data-surface-base` | Each tile frame | `card` or `plain`: the core drawing that the type starts from. |

- Inputs of the board element. The page app sets the attributes `page-id` and `page-name` of `dashboard-layout` from the compiled props `id` and `name`. Both are optional plain strings (not JSON). Without `page-id` the board has no `data-page-id`. Without a usable `page-name` (missing, empty or not of the readable form) the board uses the page id with each `_` written as `-`, and has no `data-page-name` when it has no id either. A tile without a usable `name` in the compiled props gets the same default from its id.
- `data-page-name`, `data-page-id`, `data-tile-name`, `data-tile-id` and `data-surface` are the five hooks that CSS can rely on. A name that CSS selects stays valid until someone renames the page or the tile. A rule that must survive a rename uses the id.
- One rule selects one tile of one page: `.board[data-page-name="usage-growth"] .frame[data-tile-name="weekly-chart"] { … }`. The same tile is selected by `.board[data-page-id="usage_growth"] .frame[data-tile-id="weekly_chart"] { … }`. A page name can be shared by several pages on purpose, so only the id selects exactly one page.
- A theme styles a surface type with a rule on `[data-surface="<name>"]`. The frame of a type is drawn as its base (`card` or `plain`) until a rule styles it.
- A frame with the base `plain` has no background, no border colour, no shadow and no blur. It keeps the box, margin, inner padding and footer of a card. The core removes this paint of the frame with `!important`, in the rule `.frame[data-surface-base="plain"]:not(.frame--inline)`, because a theme can paint `.frame` with `!important` (the Ultraviolet theme does), and a rule without `!important` never wins over that. A rule on `frame--emphasis-*` or `data-emphasis` that only removes paint is not needed for a plain tile.
- Painting the frame of one surface type. Under a theme that paints `.frame` with `!important`, a rule that paints the frame of one type needs `!important` on each property that conflicts, and a selector such as `.board .frame[data-surface="x"]:not(.frame--inline)`. This holds for a type of either base: for the base `plain` the selector must have more weight than the three classes of the core rule, and the one above has four. Under a theme without `!important`, a type with the base `card` needs no `!important`: a rule such as `.board .frame[data-surface="x"] { background-color: … }` outweighs `.frame:not(.frame--inline)`. A type with the base `plain` still needs `!important` and the selector above, because the core rule uses it.
- Painting the decoration. The core removes the background, border colour, shadow and blur of `::before` and `::after` of a plain frame without `!important`, with the selector `.frame[data-surface-base="plain"]:not(.frame--inline)::before` (and `::after`). A rule that draws the decoration of a type needs more weight than that selector, for example `.board .frame[data-surface="x"]:not(.frame--inline)::after`, and no `!important`. It must also set `content`.
- The status cover, the update mark, the refresh control and the focus ring of a plain tile are those of a card. An inline frame of a header control is not affected by the surface.

#### The `css` block of a tile

A tile can declare its CSS API, so that a theme or a page can style the inside of its shadow root. The declaration is optional and names two maps.

```yaml
css:
  parts:
    label: ""
    delta: "The change with an arrow. Shown only when fields.previous is mapped."
  properties:
    --dash-kpi-value-size: "Font size of the value. It also caps the hero size."
```

- Where. The block is in `meta.css` of the `view.component` entry, next to `props`. The `package.json` of the component can carry the same block in `wippy.css`. The build tool copies it into `wippy-meta.json`. The registry entry wins, as for `props`. The names follow the Custom Elements Manifest (`cssParts`, `cssProperties`).
- `parts`. A map from a part name to a purpose. The name has lower case letters, digits and hyphens, starts with a letter and has at most 40 characters. A block has at most 32 parts. The tile sets `part="<name>"` on the element. The purpose has at most 120 characters (counted as characters, not bytes). It is an empty string when the name says it all. Page CSS reaches a part with `<frame selector> <tile tag>::part(<name>)`.
- `properties`. A map from a custom property (`^--[A-Za-z0-9_-]+$`, case sensitive) to a purpose of at most 160 characters. A block has at most 32 properties. It says what the property changes. Canvas content, which a part cannot reach, is described here.
- Every `part` value that the tile renders in any state is declared, and every declared part is rendered in at least one state. A part does not depend on `.frame__content`. Every existing class stays, because themes style the tiles through classes.
- Renaming or removing a part, or a custom property, needs a major `tile_version` bump. Adding one is a minor change.
- The catalogue entry of a tile copies the block as it is (`tiles[].css`). A tile without the block has no `css` field. A block that is not valid never removes the tile: the claim loads without `css`, and the catalogue diagnostics (code area `css.*`) name the field. A name or purpose that breaks a rule, an empty `parts` or `properties`, more than 32 entries in one of them, or a list in place of a map makes the whole block not valid.

### 5.10 Inspect mode

Inspect mode draws a page at a fixed board width. A person or an agent can then see, in one screenshot, how the page looks at 1440, 1366, 1280, 1160, 768 or 390 px. Open any dashboard page with the reserved last route segment `~inspect-<px>`, for example `/dash/usage_growth/~inspect-768`. A route without the segment ends the mode. The page spec stores no inspect value.

- The attribute. The page app sets `inspect-width="<px>"` on `dashboard-layout`. The value is a whole number from 364 to 3840. Another value, or none, means no inspect mode: the markup is then the markup of a board without the attribute.
- The width. The board gets a wrapper in its shadow root. The wrapper keeps the width and the height of the host element and scrolls sideways when the board is wider. The board inside it has the requested width plus the room of its scrollbar. The layout engine and the tile frames therefore measure exactly the requested width, so the tree in use and the size class of each tile are those of a real board of that width. `.board__canvas` stays a direct child of `.board`, and the up and down scrolling stays in `.board`, so the sticky selections work as before. The host, the page and the app keep their size.
- The route. The page app removes the segment before the page parameters read the path, so a drill-down path such as `/emea/q3/~inspect-768` keeps its values. On entry into the mode the page app reads the page again, and it turns the mode on only after that read ends. A read that is late, or that ends after the viewer left the mode or asked for another width, is ignored. If the read fails, the board keeps its props, the bar names the revision as unknown, and it says that the page could not be loaded again (the attribute `inspect-error`). If a page engine of the Host does not deliver the segment, the page app reads the query parameter `inspect_width` (in the route, and at the start also in the query of the location). A route without the segment ends the mode, whichever of the two sources turned it on. The leave control also removes `inspect_width` from the location.
- The bar. The first line of the board reads `Inspect: <page id>, revision <n>, <px> px, <light or dark>`. A control `Leave inspect mode` sends the cancelable event `inspect-exit`. The page app then moves to the route without the segment. Without a handler the board removes the attribute.
- The hooks. While the mode is on, the board carries `data-inspect-width`, `data-page-revision` and `data-cut-tiles`. Without the mode the board carries none of them.
- Cut text. While the mode is on, the board checks each tile frame and everything inside it, including the contents of the tile's shadow root. It looks for content that a viewer cannot reach because a box hides more than 2 px at the bottom or at the right. This includes a box between the frame and the tile, for example the frame that clips a long state message. A box with `overflow: hidden` or `clip` counts, and so does a line clamp. A box with `overflow: auto` or `scroll` does not count, because a viewer can scroll to its content, with one exception: the tile's own scroll box, the first one below the frame, counts, because a screenshot does not show its scrollbar. Text for screen readers (a box of 1 px by 1 px or less), drawing surfaces (`canvas` and `svg`), the loading bar and the footer line of the frame do not count. A chart viewport that scrolls sideways by design (`dash-chart__viewport--scrolls`) is excluded at the right only: its vertical clipping counts. `data-cut-tiles` holds the ids of the tiles, separated by spaces, and the bar adds a line such as `cut text: growth (34 px)`. A line that ends in an ellipsis counts as `ellipsis`: `cut text: growth (80 px, ellipsis)`. The check repeats twice a second while the mode is on, because tiles load after the board, and it never runs while the mode is off.

## 6. Actions that the tile can call

```yaml
actions:
  set_status:
    description: Sets the status of one user.
    args: { type: object, required: [name, status], properties: { ... } }
```

`args` is the JSON Schema of what the tile sends. A page maps the tile's action name to one of the page's actions, and a page action binds a declared action (a `kickside.dashboards.action` registry entry). The declared action owns the rules, as in version 0.0.1 (`src/run_action.lua`):
- Its `args_schema` is the JSON Schema of all its arguments.
- Its `tile_args` lists the arguments that a tile may send. The engine refuses any other argument that comes from the browser.
- The page action can give further arguments itself in its own `args`, as fixed values or page parameters.

For the example claim, the declaration `example.status:set` lists `tile_args: [name, status]`. A default action is added to the page as `{ "kind": "function", "ref": "example.status:set" }`, and it needs nothing more, because the declaration carries `tile_args`.

When a page is published, the engine checks each mapped action. The check ends as `pass`, `fail` or `unavailable`, as in section 4.3.
- The tile's action name must exist in the claim. Otherwise the check fails.
- Each argument that the declared action requires must come from the page action's `args` or from the declaration's `tile_args`. Otherwise the check fails.
- An argument from the page action's `args` is a fixed value or a page parameter. A fixed value must be valid against the declaration's schema for it. A parameter's type must match the declaration's `type` for it. When the declaration has an `enum` for it, the parameter must be a selection whose values all belong to the `enum`. When the engine cannot tell, for example for a selection whose options come from a data point, the check is `unavailable`.
- An argument in `tile_args` that the declaration requires must be marked required in the claim's `args`, with the same `type`. For an `enum`, every value in the claim must belong to the declaration's `enum`.
- When the declaration's schema for an argument is an object or an array, or uses keywords other than `type`, `enum`, `required` and `properties`, the check passes only when the claim's schema for it is equal to the declaration's after the normalization of section 4.3. Otherwise the check is `unavailable`.

On each call, the engine still validates the real arguments against the declared action's own schema (specification section 4.7).

## 7. Streams

The module must support live streams. This section fixes the tile's side. The [real-time contract](live.md) defines topics, who receives a message, the message format, sequence numbers and what happens when access ends.

```yaml
stream:
  input: main
  modes: [replace]           # the stream modes the tile can take
  max_rate_hz: 10            # the most drawings per second
```

- The point declares which mode it sends (real-time contract). The engine refuses a page that binds a stream point to a tile whose `modes` do not include that mode. The module supports only `replace`. It does not support `append`. That mode would need a `keep` limit on rows and a row key that removes duplicate rows.
- A stream message carries the same data as a read of that input: a whole result in the input's format. A stream therefore needs no second schema.
- `max_rate_hz` limits how often the tile draws. With `replace`, only the newest result counts, so nothing is lost by drawing less often.
- The helper subscribes, applies messages in sequence order and renews the subscription (real-time contract section 5).
- Every tile that uses the helper supports timed refresh and live signals without declaring anything. Only a stream needs `stream`.

## 8. Conformance

### 8.1 Claim fixtures

Valid claims, each of which the engine must accept, so that a page can use it or a stored page can resolve it. The catalogue that agents read shows only the highest installed major of each tile and no entry with `catalog: false` (discovery contract section 2), so an older major is accepted but not listed there:
- each built-in tile;
- a plugin claim with `fit` only;
- a plugin claim with overrides, including `width: { max: false }`;
- an input with `shape: schema`;
- a tile with a required and an optional input;
- the example claim of section 2 with its default point and default action, published as a page with only `{ "type": "example.status_list" }`, after which the tile's `set_status` call with `name` and `status` passes the engine's argument check;
- two claims of one `tile` with majors 1 and 2 on two tags;
- a claim with `stream`.

Invalid claims, each of which must be left out with a diagnostic that names the component and the field:
- no `size`, or an unknown `fit`;
- `min` above `preferred`, or `preferred` above `max`, after the merge with the preset;
- `size_classes` with an unknown name, or thresholds that do not rise;
- `shape: schema` without `schema`;
- an example that fails its own input;
- an event named `action-done`;
- a claim `version` of 2.0.0;
- no `tile_version`;
- two claims with the same `tile` and the same major of `tile_version`.

### 8.2 Layout engine tests

Unit tests run at 1 px below, at and 1 px above each board width, and assert for every layout:
- every tile appears exactly once, in plan order, and stays inside its agent row;
- in a shared row, every tile's slot minus `frame.x` is at least its `width.min` at `W`;
- every row height is inside the height range of each of its tiles;
- `full_width` tiles are alone, and a single tile whose `width.min` is above `W` is alone and gets no `minSize`;
- each slot with a `width.max` gets `maxSize` of `width.max + frame.x`;
- the counterexamples of section 5.7 give the stated rows;
- a row with one tile marked `emphasis: high` gives that tile twice its normal weight, the fit check of step 3 uses the doubled weight, and a row with two marked tiles is refused.

### 8.3 Browser tests

- A 600 px board inside a 1440 px window shows the `default` layout. The test changes the board's container width, not the window.
- The checks cover each built-in tile and the plugin fixture at 1 px below, at and 1 px above each `size_classes` threshold. The attribute `size-class` has the expected value. A fixture rule `@container tile` sets a CSS custom property that agrees with `size-class`. The tile sends no data request. The tile element remains the same object as before the resize and keeps its state.
- Each built-in tile renders its example at 320 px: status `ready`, its content has a visible size above zero, and the frame does not overflow the board.
- At the largest board width, tiles with `width.max` stop at `width.max + frame.x`, and the other tiles in their row share the rest.
- Frame geometry: each frame's outer box plus its margins equals its slot, the space between two frames in a row is 24 px (two 12 px margins, section 5.6), and the footer has the same height in every tile, with or without text.
- A fixture tile whose content is taller than its place scrolls inside the tile: the tile's scroll height is larger than its client height, and the frame and row keep their heights.
- State display: for a board-drawn tile and for a fixture tile with `draws_states: true`, each of `refreshing`, `computing` and `error` with old data on screen shows the old data and a mark under `keep`, and a status panel under `replace`. Without old data, `loading`, `computing` and `error` show a status panel. `denied` always removes the data. A page that sets only one of the three states keeps the claim's or the default value for the other two. `render-state` reports `refreshing` and `has_data` correctly in each case.
- The artifact tile shows a fixture artifact by id, and a fixture component by `tag` with its `props`. A page with an unknown `tag`, with both `artifact_id` and `tag`, or with `props` over 16 KiB is refused at publish. An agent's page with an artifact tile is refused without `confirmed: true`.
- For an artifact tile bound to data, `artifact_id` from a parameter, `artifact_id` from the data input, `props` from the data input and one prop from a parameter each show the expected artifact. Publish refuses a whole `props` object from a parameter. A bound value that breaks a rule shows the tile state `error` with `invalid_options` and the field name. Choosing another parameter value shows another artifact, and only the inputs bound to the parameter read again (the test counts the reads).
- A regular user refreshes one tile and then the page. A tile refresh reads only the inputs of that tile. A page refresh reads each input once. A refresh of an input that shows `computing` sends the operation token and starts no second run. A refresh past the read limit shows `rate_limited`.
- A tile with a required input that is `ready` and an optional input that fails reports `ready` with `completeness: partial`, and shows its main value.

### 8.4 Source check

Each tile package fails its lint step when its own source has any of these:
- an `@media` rule on width, height, aspect ratio or orientation in `*.css` or in a `<style>` block of `*.vue`;
- a read of `window.innerWidth`, `window.innerHeight`, `screen` or `visualViewport`;
- a `matchMedia` call with one of those features.

## 9. For agents

The catalogue serves each tile's full claim, after the merge with its preset, as section 2.1 lists it. That includes the input shapes and schemas, the slots, the options schema, the events, the action argument schemas, the default points and actions, the size claim, the generated size line and one example per input. It also serves `frame.x`, `frame.y` and the board widths. The discovery contract will define how another agent gets this catalogue.

Read this before you plan a page:
1. Pick a tile by its description.
2. Check that the point's output matches one of the input's shapes, and that it fills the required slots, by the page's mapping or by name.
3. Write rows of tile ids in reading order. As a guide: up to four `small` tiles in a row, two `any` tiles, a `wide` tile alone or with one `small` tile, and a `full` tile alone.
4. Do not write widths, heights or board widths. The engine builds the layout for each board width from the claims.

## 10. Changes in earlier versions

- The tile entry of type `kickside.dashboards.tile` becomes a claim on the `view.component` entry. `tile_type` becomes `tile`, and `tag` becomes the entry's `tag_name`.
- New: `tile_version`, `description`, `examples`, `actions`, `stream`, `state_display` and `draws_states`, the `size-class` and `state-display` attributes, the `missing_inputs` field of `render-state`, the helper's `TileRoot`, the `artifact` tile and the `emphasis` mark in the agent's rows.
- The page grammar of specification section 5.1 is unchanged. Only how the engine fills in defaults is new: default points carry arguments, and unmapped slots map by name.
- Specification section 5.1 shows `tile_args` on the page action. Version 0.0.1 reads it from the action declaration, and this contract keeps that, because the reviewed declaration should decide what a browser may send. The next specification version corrects the example.
- `min_size` and `default_size` become `size`. Specification section 5.4 takes slot sizes from the descriptor; they now come from `size`.
- `fields` changes from a list of names to a map of slot rules, and an unmapped slot maps by name.
- `default_data` values become `{ point, args }`.
- Specification section 7.4 lets a stream tile subscribe by itself. Here the tile helper subscribes, and the engine gives the topic.
- `data-sources` entries carry `live` in place of `refresh_ms` and `live_topic` (real-time contract section 8).
- The agent's plan changes from rows of `{ tile, width% }` to rows of tile ids. Pages stored by version 0.0.1 keep their stored layouts.

### Version 0.0.3 changes

Version 0.0.3 changes this contract in two places.

- **Refresh (section 4.6).** Every tile frame and the board get a refresh control. The `data-sources` entry of an input gains `refresh`. A refresh of a `computing` input follows the running operation with its token; a refresh in any other state reads again with no token. The tile helper gains `InputReader.refresh()`; `useTile().refresh(input?)` calls it.
- **The bound artifact tile (section 4.5).** The `artifact` tile gets one optional data input `main` of shape `record` (fields `artifact_id` and `props`, instead of the shape `none`). Its `artifact_id` may be `{ "$param": "<name>" }`, a top-level value of `props` may be `{ "$param": "<name>" }`, and the record of `main` may give the artifact id or the props. A whole `props` object cannot come from a parameter. A bound value that breaks the rules shows `error` with `invalid_options` and the field name. The rules of fixed options do not change.
- The agent's rows are kept with the page (discovery contract section 8), and a hand-written layout is checked against the claims' minimum sizes at publish (discovery contract section 9). Neither changes this contract's text on sizes.

### Surfaces, names, CSS and inspect mode

- **Surface and names (section 4.7).** A tile can carry `surface` (a declared surface type) and `name` (a readable name for CSS). The page can carry `name`. The compiled props carry the effective names, and `surface` with `surface_base` for a tile that sets a surface. The changes are additive.
- **Hooks for CSS (section 5.9).** The board carries `data-page-name` and `data-page-id`. Each tile frame carries `data-tile-name`, `data-tile-id`, `data-surface`, `data-surface-base` and the class `frame--surface-<name>`. A tile of the base `plain` draws no card paint and keeps the geometry of a card.
- **The `css` block (section 5.9).** A tile component can declare the parts that page CSS reaches with `::part()` and the custom properties that the tile reads, in `meta.css`. The catalogue entry carries the block. The change is additive.
- **Inspect mode (section 5.10).** The attribute `inspect-width` of the board, and the route segment `~inspect-<px>` of the page app, draw a page at a fixed board width. A bar names the page, the revision, the width and the theme. It lists the tiles whose content is cut. The change is additive.
