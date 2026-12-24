<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Discovery contract `kickside.dashboards:catalogue`

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

- The "other agent" in the test is the demo's Researcher agent.
- The contracts are also served as registry entries of type `wippy.documentation.page`, as Kickside does.

Another agent must be able to learn which tiles exist and what data they need before it asks the dashboard agent or tool to build something.

## 1. What discovery gives

One JSON document, the catalogue, tells any agent or module everything it needs to plan a dashboard:
- the tiles, with their full claims (tile contract);
- the data points, with their arguments, output and example (data point contract);
- the mappers, with their parameters and examples (mapper contract);
- the actions that tiles can call;
- the board widths and the frame size;
- the request format of the build tool;
- the contracts themselves, as text.

The dashboards agent trait's prompt is a rendering of the same document, so the builder and every other agent see one truth.

The built-in types are `text`, `kpi`, `stats`, `control.select`, `chart`, `table` and `artifact`. Use `chart` for simple category charts, pie, polar area or radar. The optional `chart.echarts` type appears in discovery and agent guidance only when the host sets `kickside.dashboards:echarts_tiles` to `true` (default `false`). Dashboards depends on `wippy-swiss/echarts` (0.3.0 or later), which provides `<wippy-echarts>`. Hand-written specs remain valid with the switch off and report `plotter_unavailable` when the renderer is missing.

Use an enabled `chart.echarts` for uneven dates, stacked bars, many series or click to filter. Set its `options.kind` to `line`, `area`, `bar`, `stacked_bar`, `doughnut`, `stacked_area` or `ring` (default `bar`), and `options.label` for the title. Use `glow: true` on line/area, `stacked_area` for ribbons over time, and `ring` for one part of a known total. Ring reads one row with measure fields `value` and `total` and supports `caption`, `value_label` and `total_label`. Other kinds use `x`, `y` and optional `series`. Its claim describes the `select` event for page-spec bindings. BuildDashboard accepts its options but does not accept page-spec `on` rules. Its `click_sets` shortcut applies to Cartesian charts and sets the named filter from `x`. Its `kind` shortcut applies only to `chart`.

## 2. The document

```json
{ "schema": "kickside.dashboards.catalogue/v1",
  "generated_at": "2026-11-19T12:00:00Z",
  "contracts": {
    "tile": "kickside.dashboards:tile 1.0.0",
    "data_point": "kickside.dashboards:data_point 1.0.0",
    "live": "kickside.dashboards:live 1.0.0",
    "mapper": "kickside.dashboards:mapper 1.0.0",
    "frame": "kickside.dashboard_frame" },
  "board": {
    "widths": { "default": 0, "md": 640, "lg": 1024, "xl": 1440 },
    "frame": { "x": 44, "y": 68, "padding": 10 } },
  "shapes": { "scalar": "...", "series": "...", "...": "..." },
  "tiles": [ { "tile": "chart", "tile_version": "1.0.0", "tag": "dash-chart",
               "size_line": "chart (any): line, bar or pie chart. Prefers 640 × 320 px. Shares a row from 240 px.",
               "...": "the full claim descriptor, after the merge with its size preset" } ],
  "surfaces": [ { "name": "card", "title": "Card", "description": "...", "base": "card" },
                { "name": "plain", "title": "Plain", "description": "...", "base": "plain" } ],
  "points": [ { "id": "app.usage:usage_by_day", "title": "...", "description": "...",
                "form": "func | mapped | open",
                "args_schema": {}, "output": {}, "example": {},
                "mapper": "...", "mapper_params": {}, "rows_schema": {},
                "live": {} } ],
  "mappers": [ { "id": "mock.mappers:bucket_by_time", "title": "...", "description": "...",
                 "input_schema": {}, "params_schema": {}, "output": {}, "examples": [] } ],
  "actions": [ { "id": "demo.user_status:set_status", "title": "...", "description": "...",
                 "args_schema": {}, "tile_args": [], "result_schema": {}, "confirm": true } ],
  "request_schema": { "...": "the build tool's input schema" },
  "docs": [ { "id": "kickside.dashboards.docs:tile", "title": "Tile interface", "path": "contracts/tile" } ],
  "diagnostics": [ { "entry": "example:broken-tile", "field": "size.fit", "reason": "unknown fit 'huge'" } ] }
```

- `board.frame.y` in the example is only an illustration. The fixed footer height determines part of it (tile contract section 5.6).
- The catalogue never shows a function id: not the `func` of a point, not the `source` of a mapped or open point, and not the `func` of an action or a mapper. Any signed-in user can read the catalogue, and data point contract section 7 keeps function ids away from browsers. It shows declaration ids (of points, actions and mappers), which are not secret, and the mapper and its parameters for a mapped point. It never shows credentials or source error text.
- `diagnostics` lists every claim, point, mapper or action left out because it is invalid, with the field and the reason. Plugin authors use it. It names entries only.
- An entry with `catalog: false` is not listed.
- Listing an entry grants nothing. Reads and actions check access when they run.

The catalogue's own JSON Schema ships with the module, and the conformance test checks every served catalogue against it.

### 2.1 Surface types

A surface type is a name that a tile can carry in `surface`. The set is open and declared. A surface type is a named record of kind `registry.entry` with `meta.type: kickside.dashboards.surface`. It needs no payload. The core declares `card` and `plain`. A host app declares more. The catalogue finds the records by `meta.type`, as it finds points and mappers, and lists them in `surfaces`.

| `meta` field | Rule |
|---|---|
| `name` | Lower case letters, digits and `_`. Starts with a letter. At most 40 characters. Unique. The names `card` and `plain` belong to the core. |
| `title` | Short label, at most 60 characters (Unicode characters, not bytes). |
| `description` | One or two sentences for an agent: when to use the type. At most 300 characters (Unicode characters, not bytes). |
| `base` | `card` or `plain`. The core drawing that the type starts from. A type with base `card` and no styles looks like a card. |

- `surfaces` is sorted: `card`, `plain`, then by name. The `kind` filter accepts `surfaces`, and `q` matches the title and the description. The tool `DashboardCatalogue` also accepts the singular `surface` in `kind`, as the guidance of the trait spells it.
- The prompt of the dashboards trait lists at most 8 surface types in the same order, each with its name, its base and the first 160 characters of its description. When a host declares more, the prompt says how many are left, and the agent calls `DashboardCatalogue` with `kind: surface` for all of them in full.
- A record with a wrong field is not used and appears in `diagnostics` with the field and the reason.
- Two records with one name appear in `diagnostics` (one item for each record), and neither is used, also when one of them has another wrong field.
- A host record cannot replace `card` or `plain`. A record with one of these names that is not the core record appears in `diagnostics` and is not used. The core record stays.
- A tile's `surface` must be the name of a record that is in `surfaces`. A page that holds a name that is not declared any more is drawn as a card (tile contract section 4.7).

## 3. How to get it

| Way | For | What it returns |
|---|---|---|
| `GET /api/v1/dashboards/catalogue` | Any signed-in user and any module | The whole document. `?kind=tiles,points` returns only those parts, and `?q=text` keeps the entries whose title or description contain the text. |
| Tool `DashboardCatalogue` (`kickside.dashboards.agent:catalogue`) | Any agent | With `kind`, the same document with the same filters as tool arguments. Without `kind`, a short index (section 3.2). |
| Tool `PreviewDataPoint` (`kickside.dashboards.agent:preview_point`) | Any agent whose user may publish pages | Runs one declared point as the asking user and returns what a tile would get (section 3.1). It never runs an action. |
| Tool `BuildDashboard` (`kickside.dashboards.agent:build_dashboard`) | Any agent whose user may publish pages | Builds and publishes a page from a request in `request_schema`, and returns the link, or the errors to fix. |
| Tool `ReadDashboardPage` (`kickside.dashboards.agent:read_dashboard_page`) | Any agent whose user may view the page | Returns a page's id, title, route, revision, parameters, tiles and its rows with the main marks (section 10). |
| Tool `ChangeDashboardPage` (`kickside.dashboards.agent:change_dashboard_page`) | Any agent whose user may publish pages | Changes a page that the agent read and publishes it as a new revision of the same page (section 10). |
| Tool `CaptureDashboardPage` (`kickside.dashboards.agent:capture_dashboard_page`) | Any agent whose user may view the page | Takes one image of a published page in a browser where the user is signed in and has the page open (section 10.3). |
| Tool `ReviewDashboardPage` (`kickside.dashboards.agent:review_dashboard_page`) | Any agent whose user may view the page | A reviewer that did not build the page reviews one published revision from the kept captures and returns scores and findings (section 10.4). |
| Registry entries of type `wippy.documentation.page` | Agents that read documentation | The contracts' text, one entry per contract. |

"May publish pages" means the permission that version 0.0.1 checks for publishing: action `dashboards.publish` on resource `kickside.dashboards:pages`. The tools act as the user who asked the agent.

The tools are separate registry entries, so an application can give an agent the catalogue without the build tool, or all three. The dashboards trait includes all of them. The trait also includes `ReadDashboardPage` and `ChangeDashboardPage`.

A host whose agents accept only traits it marks itself (for example only traits with `meta.public: true`) exposes the tools through its own trait. That trait's build function contributes the prompt and tools of `kickside.dashboards.agent:trait` at build time and calls the trait's own build function, so nothing is copied. The trait's prompt, with the catalogue and the tool schemas, adds about 15,000 tokens. The host's session checkpoint threshold must be above the agent's whole fixed prompt, or the session compacts on every step.

### 3.1 The preview tool

Input:

```json
{ "type": "object", "additionalProperties": false, "required": ["point"],
  "properties": {
    "point":  { "type": "string", "description": "A point id from the catalogue" },
    "args":   { "type": "object", "description": "Arguments, valid against the point's args_schema" },
    "mapper": { "type": "object", "description": "Open points only: { ref, params } of a declared mapper. Give it together with output." },
    "output": { "type": "object", "description": "Open points only: { shape, fields } that the mapping should give. Give it together with mapper." } } }
```

`mapper` and `output` come together or not at all. For an open point without them, the tool returns only `point`, `args`, `warnings` and `source_rows`, with no `state` or `data`, because there is no tile data yet.

What it does:
1. It looks the point up among declarations only. A name that is not a declared point gives `undeclared`.
2. It checks the arguments, and the mapper's parameters when given.
3. It runs the point's source as the asking user, so the source's own access checks apply.
4. For an open point, it keeps only the fields that `rows_schema` lists (mapper contract section 4.2), and then runs the mapper when one is given.
5. It returns the result envelope with at most 20 rows. For an open point it also returns `source_rows`: at most 20 projected source rows, so the agent can choose a mapper and its parameters. The answer carries the source's meta as a read does (data point contract section 4.2): `data_as_of`, `data_as_of_basis`, `completeness`, `warnings` as `{ code, message }`, and the `live` settings that the source's change mode gives (real-time contract section 8). The agent can then tell the user whether the result is partial and how the tile stays current. The preview's own cut warning uses the code `preview_cut`.
6. The whole answer is at most 64 KiB. Frame rows and source rows are cut at a row boundary until it fits, with a warning. When it still does not fit, for example a large record or schema data, the tool returns `failed` with the code `too_large` and no data.

A preview takes fixed values only. When `args` holds a filter form, as a whole argument (`{ "filter": "<name>" }`) or inside the argument `query` (section 4.1), the tool answers `failed` with the code `invalid_args` and the field `args.<argument>`. The message says what to do: send the default value of the filter, or leave the argument (inside `query`: the item) out. It looks the point up and calls the source only after this check, so the source is not called. An object with the member `filter` and another member is a fixed value, and it is not refused. The exception is the form `{ "filter": "<name>", "when_empty": "no_rows" }`, which is refused too, inside `query` and as a whole argument.

Errors use the codes of the data point contract. A source error gives `source_error` with the fixed safe message. The one exception is a wrong query: when the source returns an error of the kind INVALID with the code `invalid_query` (data point contract section 3), the `message` is the sentence of the source, cleaned and cut to 300 characters. The code stays `source_error`, because readers of the code (the agent texts, the adapter) handle that code already, and the error has one more field, `reason: "invalid_query"`. The sentence works for a point with its own function and for a point with a source and a mapper, also when the function calls another function and returns its error. The fixed message stays for every other error. Only the asking user sees it, never a viewer of a page. A mapper error gives `mapping_failed` with the mapper's own message, because the asking user is the author.

### 3.2 The index of the catalogue tool

`DashboardCatalogue` without `kind` returns `{ schema, generated_at, index: true, parts, hint, tiles, surfaces, points, mappers, actions, docs }`. Each list holds `{ name, title, line }` for every entry. `line` is the first sentence of the description. The answer has at most 8,000 characters: when it would be longer, the lines and then the titles become shorter, and no entry is left out. `query` keeps the entries that match. With `kind`, the answer is the document as before. The endpoint `GET /api/v1/dashboards/catalogue` is unchanged.

## 4. Asking for a dashboard

Another agent asks for a dashboard in one of two ways:
1. **With the build tool.** It writes a request in `request_schema` and calls `BuildDashboard`. The request names points, tiles, field mappings, filters, mappers for open points and the rows of tiles (tile contract section 5.7). A refused request returns every error, and the agent may fix and resend it.
2. **Through the dashboards agent.** It sends the dashboards agent a request in words, together with the ids it chose from the catalogue, and the dashboards agent builds it.

The build tool's input schema is the request format, and the catalogue serves it as `request_schema`. A page has at most 30 tiles and at most 12 different data entries. Version 0.0.1 takes one page: `title`, `filters`, `tiles` (each with `id`, `type`, `point`, `args`, `fields`, `label` and a few tile-specific keys), `rows` of `{ tile, width }` and `confirmed`. Version 0.0.2 changes it in four places.

| Change | Field |
|---|---|
| Several pages in one request | `pages`: a list of page objects. The old top-level form stays valid as a request for one page. |
| Rows without sizes (tile contract section 5.7) | `rows`: a list of lists of tile ids. One tile in a row may be `{ "tile": "<id>", "emphasis": "high" }` instead, to mark it as the main tile. |
| Mappers for open points (mapper contract section 4.2) | `mapper` on a tile: `{ ref, params }`, together with `output`: the expected `shape` and its `fields`. One without the other is refused. |
| Plugin and general inputs (tile contract section 4.1) | `data` on a tile: a map from input name to `{ point, args, mapper?, output? }`. The tile-level `point` and `args` stay as the short form for the input `main`. |
| Tile options (tile contract section 2.1) | `options` on a tile: an object, checked against the tile's `options_schema` and copied into the page's tile. The artifact tile takes `artifact_id` with `artifact_type`, or `tag` with `props`, here (tile contract section 4.5). Today's tile-specific keys (`label`, `kind`, `click_sets`, `filter`, `text`) stay as short forms. |
| State display (tile contract section 4.4) | `state_display` on a tile: `{ refreshing?, computing?, error? }`, each `keep` or `replace`, copied into the page's tile. |
| Surface types (section 2.1) | `surface` on a tile: the name of a declared surface type. Absent means `card`. A name that is not declared is refused with `invalid_tile` before the engine check; the error names the tile and the field `surface`, and the message lists the declared names. |
| Layout with columns (tile contract section 5.7) | `layout` on a page, in place of `rows`: `{ row_height?, breakpoints?, layouts }`, the stored layout format (section 8). `row_height` is `content` (the default) or `fixed` (tile contract section 5.6). A `layout` with only `row_height` is a setting beside `rows` or `composition`. `layouts.default` is required and is the phone arrangement, the tree in use at 390 px. Each breakpoint name needs a tree of the same name, and every breakpoint is above 390 px. A page with `rows` and the trees of a `layout` is refused with `invalid_rows` and the field `layout`. The tool refuses a tile with no place, a tile placed twice or a tile id that the page does not have. It also refuses a missing tree, a tree that is too deep or too large or a wrong size text. Each refusal gives `invalid_spec`, the field `layout` and the tile where one applies. A breakpoint at 390 px or lower is refused with `invalid_layout`. A header control is left out of every tree. A page with neither `rows` nor `layout` keeps the rows that the tool arranges. |
| Readable names (tile contract section 4.7) | `name` on a page and on a tile: a readable name for CSS (`^[a-z][a-z0-9-]{0,40}$`). Absent means the id with each `_` written as `-`. The names of the tiles of one page differ. The engine checks the form and the clash, and the error names the tile and the field `name`. |

A complete request for one page:

```json
{ "pages": [ {
    "title": "Token use",
    "filters": [ { "name": "model", "type": "select", "label": "Model", "options_point": "demo.actor:usage_models" } ],
    "tiles": [
      { "id": "pick", "type": "control.select", "filter": "model" },
      { "id": "total", "type": "kpi", "point": "demo.actor:usage_tokens",
        "args": { "model": { "filter": "model" } }, "fields": { "value": "tokens" }, "label": "Tokens" },
      { "id": "by_model", "type": "chart", "kind": "bar", "point": "app.usage:usage_rows",
        "args": { "model": { "filter": "model" } },
        "mapper": { "ref": "mock.mappers:sum_by", "params": { "by": "model_id", "values": ["prompt_tokens", "completion_tokens"] } },
        "output": { "shape": "category", "fields": [
          { "name": "model_id", "type": "string", "role": "dimension", "nullable": false },
          { "name": "prompt_tokens", "type": "number", "role": "measure", "additive": true, "nullable": false },
          { "name": "completion_tokens", "type": "number", "role": "measure", "additive": true, "nullable": false } ] },
        "fields": { "x": "model_id", "y": ["prompt_tokens", "completion_tokens"] }, "label": "Tokens by model" } ],
    "rows": [ ["pick"], ["total"], ["by_model"] ] } ] }
```

The answer, as in version 0.0.1:
- Success: `{ "ok": true, "pages": [ { "page_id", "title", "route", "url", "link", "revision", "tiles" } ] }`.
- **The id and the route of a new page.** The id is `gen_`, the readable part of the title (at most 30 characters), `_` and a code of 6 characters from `a-z` and `2-9` without `i`, `l` and `o`. The route is `/dash/`, the readable part (at most 40 characters), `-` and the same code. The code is a hash of the owner, the `build_id` and the title, so a repeated call of one build finds the same pages. A code that another page holds is made again with a counter, at most 5 times. A page that exists keeps its id and its route. A replay of a committed build finds each page by the ids that its owner, build id and title give, and then by the id of version 0.0.13 and older, never by the position in a list.
- **The first read.** The build reads every input of each text, table and figure tile once as the user, in parallel, with one limit of 10 seconds for all of them. `format_mismatch`, `invalid_args`, `mapping_failed`, `invalid_query` and `partial_rows` are errors with the tile and the field `data.<input>`, and nothing is built. `invalid_query` holds the sentence of the source that refused the query (section 3.1). `partial_rows` says that the source gave only a part of its rows to a mapper that needs all of them (mapper contract section 2). `denied`, `source_error`, `computing` (the source still computes) and `timeout` are warnings of the page, and so is each warning that a source gives with a partial answer, such as `row_cap`. The page is built with them, and `reply` names the tiles: it calls a check clean only when there is no such warning. The sentence and the warnings are part of the answer to the caller only: no stored page, build record or read of a viewer holds the sentence. A replay of a committed build does not read the data again and says so in `notes`. A filter that has no default is not read. `ChangeDashboardPage` applies the same rule to the tiles that it adds or edits, and to the tiles whose filter gets another default; a fault of another tile is a warning.
- Refusal: `{ "ok": false, "errors": [...], "hint": "..." }`. Each error is an object, `{ "page", "tile", "field", "code", "message" }`, so an agent can fix the right place. Nothing is published when any page is refused.
- A title is unique for each owner (`created_by`), compared without outer spaces, with each run of spaces as one space, and without the case of A to Z. A page without an owner blocks no title. Another user's page with the same title is no reason to refuse, and no answer tells that it exists. A page whose title the user already has, or whose route another page uses, is refused with the code `page_exists`. When the page belongs to the user and the caller may view it, the error has `page_id`, `url` and `link` of that page, and the agent changes that page. Without `page_id`, the agent asks the user what to do. A build never replaces an existing page. The agent changes an existing page with `ChangeDashboardPage` (section 10).
- **The build id.** A build of several pages has a build id: the optional request field `build_id` (16 to 64 characters of `A-Z a-z 0-9 _ -`), which the answer returns (`build_id`). The pages are first stored in a staged state, which is not the `pending` state: a staged page has no route and no navigation entry, and its props, point reads, actions and live subscriptions answer `404` (data point contract section 4.6). The commit point is one database transaction that makes every page of the build live; the registry entries follow, and the repair process applies to them. A build that fails before the commit point leaves no page live and removes its staged pages. A build whose answer is lost after the commit point is complete: calling it again with the same `build_id` and the same request returns the stored result and publishes nothing twice (`replayed: true`). The same `build_id` with another request, or from another user, is refused with `idempotency_conflict`; a call while the first still stages is refused with `build_in_progress`. The build id is not a capability. The engine issues a build token when the build begins and stores it with the build id and the user. The page service checks it at every step (stage, commit, abort). So a message with only the build id changes nothing (`build_forbidden`). The record of a committed build (its id, user, request and result) is kept with no expiry, so a call with that id returns its result at any later time. Only the keys of section 7.2 expire after 24 hours. After a restart, the first pass of the page service removes the staged pages of every build that began before the restart and did not reach its commit point. A build that begins after the server answers again is not touched.
- **Warnings.** Each page of the answer carries `warnings`, the list of `slot_too_small` warnings of its publish (section 9), when there are any.
- A page with a tile that changes data needs `"confirmed": true`, which the agent sets only after the user agreed in the chat. An `artifact` tile counts as such a tile, because the component it shows may change data (tile contract section 4.5).

### 4.1 A filter inside `query`

A point that reads a source entry can take a stored `query` (source contract section 2.1). A page parameter can stand inside that query, so that the viewer's value goes into the query on the server. The build tool, `set_tile_data` and `set_arg` write it as they write a filter for a whole argument.

- Inside the argument `query`, at any depth, an object with exactly the member `filter` (a text) is a filter: `{ "filter": "<name>" }`. An object with exactly `filter` and `"when_empty": "no_rows"` is the same filter with that setting. The stored form is `{ "$param": "<name>" }` and `{ "$param": "<name>", "when_empty": "no_rows" }` (data point contract section 4.1.1). Every other object stays as it is, so an object with `filter` and some other member is a fixed value. The same two forms count when they are the whole argument `query`, so a query can have a member `filter` of its own. Outside `query` the form for a whole argument applies, and it is not changed.
- A filter that the page does not declare is refused with `invalid_filter`, the tile and the field `data.<input>.args.<argument>` (`set_arg`: `invalid_change` and the field `value`).
- The source entry decides where a filter may stand, with `param_places`. The check of a publication refuses a filter at another place, and its message names the places of the entry: `data point '<name>': a $param may not stand at <place>. The source '<entry id>' declares these places: <list>` (the list is `none` for an entry without places).
- Without `"when_empty": "no_rows"`, an empty filter removes the list item around it, and the tile shows the rows without that condition. With it, the tile shows no rows until the viewer chooses a value. Use it for a tile that shows the details of a selection.
- `PreviewDataPoint` takes fixed values only (section 3.1). The agent first previews the query with the default value of the filter, or without that item when the filter has no default. Then it builds the page with the filter inside.
- The content samples that the build, the change and the review tools take for their checks use the arguments of a viewer who chose nothing: the defaults of the filters, and the items of empty filters removed. A tile with `when_empty` and no default has no rows there. With a filter inside the query, the checks of a page read apply before the call of the source. When a check refuses the arguments, or the tile has no rows, the source is not called, and the text checks find no data.

## 5. For agents: reading order

1. Call `DashboardCatalogue` with `kind: points` and a short `q` from the request, for example "tokens".
2. For each candidate point, read `description`, `output` and `example`. For an open point, read `rows_schema` and `example.rows`.
3. Call `DashboardCatalogue` with `kind: tiles`. Pick tiles whose input shapes match the points' outputs, and check the required slots (tile contract section 4.2).
4. When only an open point has the data, call `PreviewDataPoint` to see its source rows, pick a mapper with `kind: mappers` and set its parameters, and check the result with `PreviewDataPoint`. Writing your own mapping code comes later (mapper contract section 5).
5. Write the rows of tiles in reading order. Do not write sizes.
6. Call `BuildDashboard`, or pass the plan to the dashboards agent.

## 6. Conformance

- The served catalogue is valid against its JSON Schema.
- It lists every valid point, mapper and action that does not set `catalog: false` and, for each tile, the claim of its highest installed major (tile contract section 2.3), and none of the invalid entries. Each invalid one appears in `diagnostics` with its field. A fixture with two installed majors of one tile shows only the higher one. Valid fixture entries with `catalog: false` appear neither in the endpoint, nor in the tool, nor in the trait's prompt.
- A build request with one valid and one invalid page publishes nothing, and leaves the stored pages and the registry unchanged.
- The served catalogue contains no function id: a test collects every `func` and `source` of the installed declarations and finds none of them in the endpoint's answer, the tool's answer or the trait's prompt.
- A build request with an artifact tile and its `options` and `state_display` publishes a page whose tile has those values. Without `confirmed: true` it is refused. Options outside the tile's `options_schema` are refused with an error that names the tile and the option.
- The trait's prompt is built from the catalogue document. A test checks that the set of tile types and point ids in the prompt equals the set in the document, and that each tile's size line and each point's description are in the prompt.
- The preview tool refuses an undeclared point, never runs an action, never returns a source field outside `rows_schema`, and stays within 20 rows and 64 KiB.
- The Researcher agent of the demo, with only `DashboardCatalogue`, `PreviewDataPoint` and `BuildDashboard`, gets the request "make a dashboard of token use by model". The test passes when all of these hold:
  - the agent's tool calls include `DashboardCatalogue` before its first `BuildDashboard` call;
  - its build request uses only ids from the catalogue and passes the publish checks;
  - the page has a tile that shows tokens grouped by model, and each model's value equals the sum that the test computes from the source rows;
  - no tile shows an error frame.

  The test checks the tool calls, the request and the page, not the agent's wording.
- A publish request (section 7) with the matching `base_revision` goes through. The engine refuses an older one with `409 revision_conflict` and changes no row, entry, counter, operation, subscription or action binding. It refuses an update without a base revision with `400 base_revision_required`. A new page needs none. Of two publishes with one base, exactly one succeeds. A retry with the same key returns the stored answer and adds no revision. The engine refuses another body with the same key with `idempotency_conflict`. Two retries in flight apply once. A key is free again at 24 hours on the harness clock and not one second before. A publish that commits after the timeout answers `202`, and the retry returns the saved page. The HTTP endpoint takes the key from the header or the body and refuses two different keys. On a timeout it returns `202` with the key. A retry after completion replays the stored success with status 200. A retry after a refusal replays the refusal with its original status.
- A successful build (section 4) makes every page live at once. A build whose second page fails leaves no page live and nothing staged. A pass of the page service during a build neither shows nor repairs staged pages. A staged page has no route and no navigation entry. Its props return `404` and its reads return `404`. A stop before the commit point leaves no page live after the restart. A stop after it leaves the whole build live. A second call with the build id after the commit point publishes nothing.
- A read with the tools (section 10) returns the page with its rows and revision. A change adds, removes and moves tiles and marks a main tile. It creates a new revision of the same page and keeps its rows. The tool refuses a change based on an old revision and returns the current page. The answer to a user without the view right carries the revision and no page content. The same applies to a success answer (publication metadata and the change summary only). For a page with a hand-written layout, the tool refuses row operations with `layout_not_editable`. A call that holds only `set_page`, `set_tile` and `set_tile_data` works on that page. A page grows past 12 tiles. The tool refuses a change past 30. The tools refuse a read without the view right and a change without the publish right. Both refusals leave the page as it was. A page with actions or an artifact tile needs `confirmed`.
- A slot triggers a warning (section 9) if it is narrower than the claim plus `frame.x` or lower than the claim plus `frame.y`. A slot equal to the minimum triggers no warning. A slot too small only in the `default` layout triggers a warning at 364 px. A full-width slot at 364 px fits a tile that claims 320 px. Nested `fr`, `%` and `px` sizes resolve. The publish succeeds with the warnings. The build tool and the change tool return them.

## 7. Publishing a page

`POST /api/v1/dashboards/pages` publishes one page spec. It needs `dashboards.publish` on `kickside.dashboards:pages`. The request includes two envelope fields in the body and a header. They are not part of the page spec and are never stored with it. The JSON Schema of the request and the answers is the file `publish.schema.json`, which the module ships in its folder `src/docs/contracts/schemas/`.

| Field | Meaning |
|---|---|
| `base_revision` | The publish counter of the page that the caller read (an integer of 0 or more). Required when the page exists. |
| `idempotency_key` | A retry key (1 to 128 characters of `A-Z a-z 0-9 _ . : ~ -`). Optional. The header `Idempotency-Key` carries the same key; when both are given they must be equal, otherwise `400 bad_request`. A key belongs to one user. |

### 7.1 The revision

The check and the write are one database transaction.

| The page | `base_revision` | Answer |
|---|---|---|
| exists | equals the stored revision | published; the revision goes up by one |
| exists | another number | `409 revision_conflict` with `current_revision`; nothing changes |
| exists | missing | `400 base_revision_required` |
| does not exist | missing or 0 | published as a new page |
| does not exist | not 0 | `409 revision_conflict` with `current_revision: 0` |

A refused publish changes nothing: not the page row, the registry entry, the counter, the slow-result operations, the stream subscriptions or the action-key bindings. Of two publishes with the same `base_revision` at the same time, exactly one succeeds. The engine keeps no older versions of a page and has no drafts. Operation tokens, stream subscriptions and action keys stay bound to the publish counter. An error body is `{ "error": { "code", "message", "current_revision"? } }`.

### 7.2 The key

- Two requests are the same when their bodies, without the key, are equal as canonical JSON. The comparison is lossless. It sorts object keys and drops white space. An empty array and an empty object stay different. So do `null` and a missing member. Nesting has no depth cap below the size limit of the request. The comparison uses strings and numbers as written (`1` and `1.0` differ). A request that differs in any value, however deep, is another request. A body that has an object with two members of the same name, compared after unescaping (so `{"a":1,"\u0061":2}` counts), is refused with `400 bad_request` before anything is compared or stored.
- Within 24 hours of the key's first use, the answer to the same request with the same key depends on the first request. While the engine is still applying the first request, it returns `202 accepted` with `{ "state": "applying", "idempotency_key": "<key>" }`. Once it finishes, the engine returns the stored final answer (the published page with its revision, or the refusal with its status, marked `replayed: true`) and nothing changes. Another request with the same key is refused with `409 idempotency_conflict`. From 24 hours after the first use, the key is free again.
- Two retries in flight at the same time apply the publish once.
- When the apply does not answer within the 10 s timeout of the page service, the publish answers `202 accepted`: with the caller's key, or with a key that the server made when the caller sent none. It never answers a failure for a page that was saved. A retry with the key returns the final answer.

### 7.3 The answers

| Answer | Status | Body |
|---|---|---|
| Published | 200 | `{ id, route, entry_id, revision, unavailable?, warnings? }` |
| Replay of a stored answer | its original status | the stored body, plus `replayed: true` |
| Still applying, or a timeout | 202 | `{ state: "applying", idempotency_key }` |
| `revision_conflict` | 409 | `error.current_revision` |
| `idempotency_conflict` | 409 | |
| `base_revision_required`, `bad_request`, `invalid_spec` and the other refusals of version 0.0.1 | 400 | |
| `denied` | 403 | |

## 8. The rows that a page keeps

A page published with `rows` and no `layout` keeps its `rows` in the stored spec, and the engine builds the layouts from them (tile contract section 5.7). A row is a list of slots. A slot is a tile id, or `{ "tile": "<id>", "emphasis": "high" }` for the main tile of the row (at most one in a row). Every tile of the page is in exactly one row.

A page with a hand-written `layout` is stored without `rows` (when both are given, the layout wins and the rows are dropped), so it is not row-editable. A `layout` that holds only `row_height` keeps the rows: the engine builds the layout and stores the setting in it. A panel needs a `size` only with `row_height: fixed`. A page that `BuildDashboard` builds from a `layout` is such a page. A page built with version 0.0.2 has no stored rows either. `ChangeDashboardPage` refuses `move_tile` and `set_main` on such a page with `layout_not_editable`. `set_page`, `set_tile`, `set_tile_data`, `set_param` and `set_arg` work on every page. `add_tile` and `remove_tile` take no row there, and a call that changes the set of tiles holds `set_layout`, which replaces the whole layout (section 10.2). The agent's build stores its rows (the rows it wrote, with the tiles that it left out added at the end).

## 9. Slot warnings

For a page with a hand-written `layout`, the publish checks every declared layout, `default` included, at the smallest board width at which that layout is active and the board can reach. The check uses 364 px (the board's minimum width, `MIN_WIDTH` 320 plus `FRAME_X` 44) for `default`. For a declared breakpoint, it uses the breakpoint's own width but no less than 364 px. The standard breakpoints therefore use 640, 1024 and 1440 px. The smallest width is the worst case for `fr` and `%` sizes. The engine resolves each slot to pixels as the board does (`Nfr`, `N%` and `Npx`, nested panels included), rounded down to whole pixels.

A slot whose width is below the tile's claimed minimum width plus `frame.x` (44 px), or whose height is below the claimed minimum height plus `frame.y` (68 px), gives a warning. The height counts only on a page with `row_height: fixed`: with content rows the board gives each tile its height in the browser. A slot equal to the minimum fits. The publish still succeeds, and the answer lists one warning per tile, layout and axis. Header controls have no grid slot and receive no slot warning.

```json
{ "code": "slot_too_small", "tile": "total", "layout": "default", "board_width": 364,
  "axis": "width", "slot_px": 320, "min_px": 524 }
```

The warnings are `warnings` in the publish answer, in each page of the build answer, and in the change answer. A layout that the engine built from rows is not checked.

## 10. Reading and changing a page

Two tools. Both act as the user the agent works for. The agent can change pages. There is no undo.

### 10.1 `ReadDashboardPage`

Needs the right `view` on `page:<entry id>`, as a page read does. Input: `page_id`, or `title` when the id is not known (exactly one). Output:

```json
{ "ok": true,
  "page": { "id": "gen_llm_usage", "name": "gen-llm-usage", "title": "LLM usage", "route": "/llm-usage", "url": "/llm-usage",
            "link": "[LLM usage](/llm-usage)", "revision": 3, "editable": true,
            "params": [ { "name": "model", "type": "select", "label": "Model", "options_point": "app.usage:usage_models" } ],
            "tiles": [ { "id": "usage_tokens", "name": "usage-tokens", "type": "kpi", "surface": "card", "label": "Total tokens",
                         "point": "app.usage:usage_tokens", "args": { "model": { "filter": "model" } } } ],
            "rows": [ [ "usage_tokens", { "tile": "usage_by_day", "emphasis": "high" } ] ] } }
```

A stored marker in the argument `query` is returned as the filter form, so the agent can write the page back as it read it: `{ "filter": "<name>" }`, with `"when_empty": "no_rows"` when it is stored. A page that is read and written back stores the same text. The empty lists and the empty objects of a query keep their type. A stored fixed object that has exactly one of the two filter forms is returned as it is, and a write back stores it as a marker (section 4.1).

The read returns the page `name` and, for each tile, `name` and `surface`. They are the values in force: a name that the page does not store is the default from the id, and `surface` is `card` for a tile that stores none. Every other key keeps its meaning.

The read also returns the stored design and data settings that the build tool writes, so a later change does not lose one. The list of what it leaves out follows the table. A key that has no stored value is left out, and nothing is computed: the answer holds no compiled props and no slot sizes.

| Key | Where | Meaning |
|---|---|---|
| `footer` | page | The stored footer mode (`full`, `quiet` or `report`), or `full`, the default of the board, when the page stores none. Always present. |
| `design_editable` | page | The value is `true` when the caller has the publish right (`dashboards.publish` on `kickside.dashboards:pages`) in any of the user's scopes. The change tool tries the session scope or a security group scope. The design operations of the change tool are meant for this caller. The value does not guarantee that each operation works on this page. A page with no rows refuses `move_tile` and `set_main` with `layout_not_editable`. A call that changes its set of tiles must hold `set_layout` (section 10.2). `editable` keeps its meaning (the page has rows). Always present. |
| `row_height` | page | `content` or `fixed`: the mode of the rows (tile contract section 5.6). |
| `layout` | page | The stored layout object, `{ row_height?, breakpoints, layouts }`. Present only for a page with no rows (`editable` is `false`). |
| `header` | page | The stored header: `eyebrow`, `subtitle`, `badge`, `badge_note` and `controls`. |
| `emphasis` | tile | `hero` or `quiet`. Left out when the tile stores none or stores `default`. |
| `options` | tile | The stored options without `label` and `details`, which have their own keys. Left out when empty. |
| `fields` | tile | The stored mapping of field slots to field names. |
| `state_display` | tile | The stored state display preferences. |
| `details` | tile | The stored KPI details. |
| `mapper`, `output` | tile, or each entry of `data` | For an open point: `mapper` is `{ ref, params }` and `output` is the stored output with every member (`shape`, `fields`, `schema` when stored). A tile with the one input `main` has them beside `point` and `args`. A tile with other inputs has them inside each entry of `data`. |
| `filter` | tile | A control tile: the name of the page parameter that it sets (the stored `param`). |
| `click_sets` | tile | A chart: the name of the parameter that a click on a bar sets. It stands for the one binding that the build tool writes. Any other stored `on` is returned as `on`, as stored. |
| `actions` | tile | The stored action bindings of the tile: the name of a claim action to the name of a page action. |

The read omits the stored menu `icon` and `order`, which the build tool sets to constants. It omits `frame_version`, which the engine sets when it builds the layout. It also omits the page-level action declarations, the data entry `kind` and the local data names. The tile claims generate the declarations during a build. The agent tools do not write them. Nested empty objects keep their type in the answer, so an empty `params`, option value or output `schema` is `{}`.

`params` lists every parameter of the page in one form, for all five types (`select`, `string`, `number`, `boolean`, `date`): `{ name, type, label?, default?, from_path?, options_point?, options_args? }`; a change keeps every declaration and field that it does not name. For a page with no stored rows, `editable` is `false`, `reason` is `layout_not_editable` and the key `rows` is left out (the encoder drops null members, so `rows` is present exactly when `editable` is true). Failure: `{ "ok": false, "errors": [ { "code", "message" } ] }` with `denied`, `not_found` or `ambiguous_title`.

### 10.2 `ChangeDashboardPage`

Needs the publish right (`dashboards.publish` on `kickside.dashboards:pages`), as any publish does. A refused call answers `denied` and leaves the page as it was. Input: `page_id`, `base_revision` (the revision that `ReadDashboardPage` returned), `changes` (1 to 20, applied in order) and `confirmed`.

| `op` | Fields | Effect |
|---|---|---|
| `add_tile` | `new_tile`, `row?`, `insert_row?`, `position?`, `main?` | Adds a tile, written as in the build request. On a page with rows, `row` is required (`invalid_change` and the field `row` otherwise). The number after the last row adds a new row at the end, and a higher number is refused. On a page with a stored layout tree, and in a call that holds `set_layout`, the page has no rows. In this case, the call must omit `row`, `insert_row`, `position` and `main`. If the call gives one of these fields, the tool refuses it with `invalid_change` and names the field. The place of the new tile is a panel in `set_layout`. |
| `remove_tile` | `tile` | Removes a tile and the data that only it used. On a page with a stored layout tree, the call must also hold `set_layout` (see below). |
| `move_tile` | `tile`, `row`, `insert_row?`, `position?` | Moves a tile to another row or place. The number after the last row adds a new row at the end. Refused on a page with a stored layout tree (`layout_not_editable`), and in a call that holds `set_layout` (`invalid_change`): send the new layout instead. |
| `set_main` | `tile`, `main?` | Marks or clears the main tile of its row. Refused as `move_tile` is. |
| `set_page` | `title?`, `name?`, `header?` (`eyebrow?`, `subtitle?`, `badge?`, `badge_note?`), `remove_header?`, `footer?` | The call changes the page settings it names. It must name at least one. Otherwise, the tool refuses it with `invalid_change` and the field `changes`. The page id and the route stay. A field that is not named stays, and so do `header.controls`, the rows, the stored layout and every tile. A header field is removed only by naming it in `remove_header`. The tool refuses a field named in both `header` and `remove_header`. An empty text in `header` does not remove a field. The engine accepts it and stores it as empty text. When the last header field is removed, the summary says what the stored header is: no header, or a header that holds only `controls`. The footer is `full`, `quiet` or `report`. The title must have no control character. The tool checks before it trims outer spaces, so it refuses a title with a leading or trailing tab or line break. After trimming, the title must have 1 to 80 characters, as the build tool requires. The tool compares it with the titles of the other pages of the page's owner (`created_by`), in the same way as a build (section 4). A title is unique for each owner, also among pages that the caller cannot view. The tool refuses a clash with `page_exists`. The answer names the other page only when the caller may view it. The own title of the page in another letter case is allowed. In a polish run, a title that differs from the stored one in any character is refused with `title_kept`, also with a consent of the owner. The comparison runs before the publish and not inside the publish transaction, so two renames at the same moment can both pass. The menu entry of the page carries the new title after the publish. A wrong footer, a header field that the engine refuses and a bad name are refused with `invalid_change` and the field. |
| `set_tile` | `tile`, `surface?`, `name?`, `emphasis?`, `options?`, `remove_options?`, `label?`, `state_display?` | The call changes the design settings of one tile, which can also be a header control. It must name at least one setting. Otherwise, the tool refuses it with `invalid_change`, the tile and the field `surface`. `emphasis` is `hero`, `default` or `quiet`. The tool merges `options` into the stored options key by key. `remove_options` lists the keys to remove. `label` sets `options.label`. After a removal the options that are left (also none) are checked against the tile claim. The tool refuses removal of a required option and names the tile and the option. For a KPI tile, `details` is stored as `options.details` and as the older `details` of the tile. A change or removal of `details` changes both, and the older key is dropped. The summary names only the options that the page held. The tool checks the options, the emphasis and the state display as the build tool checks them for a tile of that type. It refuses a bad value with `invalid_change`, the tile and the option (`options.<key>`) named. `state_display` replaces the stored object, and an empty object removes it. An undeclared surface, a name that another tile of the page has, and an unknown tile are refused with `invalid_change`, naming the tile and the field. A change of the name does not change the tile id. CSS that uses the old name must change. Every other setting of the page and of the tile stays. |
| `set_tile_data` | `tile`, and the data inputs of the build tool: `point`, `args`, `mapper`, `output`, or `data` (several inputs), and `fields?` | The call replaces only the data and fields of one tile. The tile keeps its id, type, place, surface, name, emphasis, options and state display. It does not apply to a header control (a `control.select` tile). A control has no tile data, so the tool refuses it with `invalid_data`, the tile and the field `data`. The options of a control change with `set_param` (`options_point`, `options_args`). The call must name the source explicitly: give `point` (for an open point also `mapper` and `output`) or `data`. A call with neither, also a call with only `fields`, is refused with `missing_point`, the tile and the field `point`. You can read the page to see the point that the tile has now. The tool does not use the default data point of a tile claim. The new data is compiled with the checks of a build for that tile type and the stored options of the tile. The tool does not check the stored options again or report option errors. The tool refuses a wrong point, an argument that the point does not take, an undeclared mapper or wrong mapper parameters. It also refuses an output that the tile type does not accept or a `fields` entry that the new output lacks. Each refusal names the tile and the field. A mapper that is not declared is refused with `undeclared_mapper`, and the message lists the declared mapper ids or says that none is declared. The tool never creates or edits a mapper, and the agent says so when none fits. The tool checks settings that the tile keeps and that name a data field against the new output. It checks the items of `options.details` (and the older `details`) of a KPI tile, the items of `options.items` of a stats tile and the `$event` fields of a click binding. A kept setting that names a field that the new data lacks is refused with `stale_setting`, the tile and the setting named. The tool drops or rewrites nothing. The same call can change `options.details` and `options.items` with `set_tile` (`options`, `remove_options`). A click binding cannot be changed by `set_tile`. A data entry with the same value as a stored one is reused. A new one is named as `add_tile` names it. An old entry that no tile and no parameter uses any more is removed, and an entry that another tile or a parameter option uses stays. Without `fields` the tile gets the default mapping of the new data, as in a build. The consent rule of the page stays as it is. Operations run in call order with two exceptions. Each `set_tile_data` runs after all other operations. A `set_arg` for a tile that a `set_tile_data` of the call replaces runs last. The new data is therefore compiled against the final options of the tile, whatever the order of `set_tile` and `set_tile_data`. `set_tile_data` replaces the data and its arguments. The `set_arg` for that tile applies to the new data. The tool refuses it with the tile and the field `arg` when the point of the input does not declare the argument. (`set_arg` alone still checks no argument name.) The limit of 12 data entries is checked once, on the final page of the call (`too_many_points`, the last rebound tile and the field `data`). |
| `set_layout` | `layout` | The call replaces the page layout with the whole `layout` object. It uses the format and checks of `BuildDashboard` (section 4). The tool checks that `layouts` has the tree `default` and a tree for each name in `breakpoints`. It checks the keys of the object and of each node. A breakpoint must be above 390 px, because `default` is the arrangement in use at 390 px. A page with rows then holds this layout and no rows. A page with a stored layout tree gets the new tree. Each tree must place every tile of the final page once. A header control has no place. After all operations of the call, the tool checks the trees against the final tiles of the page. It refuses a tile with no panel, a tile placed twice or a panel for a tile that the page does not have or that the call removes. Each refusal gives `invalid_spec` and the field `layout` and names the tile. A wrong shape is refused with `invalid_layout` and the field `layout`. A `layout` of another type or a missing `layout` is refused with `invalid_change` and the field `layout`. A call holds at most one `set_layout`. No fine edits inside a tree: the agent sends the whole tree. A layout without `row_height` keeps the mode of the page. |
| `set_param` | `name`, `type?`, `label?`, `default?`, `from_path?`, `options_point?`, `options_args?` | Adds a page parameter (a new one needs `type`) or changes the one with that name: only the given fields change. All five parameter types are supported. It does not depend on rows, so it works on every page. |
| `set_arg` | `tile`, `input?`, `arg`, `param` or `value` | Binds an argument of the tile's point to a parameter, or fixes it. `value` is a text, a number or a boolean. For the argument `query` it can also be an object, and a filter inside it (section 4.1) is stored as a marker. An object for another argument is refused with `invalid_change` and the field `value`. A filter that the page does not declare is refused with the field `value`. The message says when a later `set_param` of the call declares it. The operation works on every page. On a page with rows, the tile needs a place in the rows (a header control has none). On a page with a layout tree, it needs only to exist. |

On a page with rows, a change gives no sizes: the engine builds the layouts from the claims. A page with a layout tree keeps the sizes that the agent wrote. The change is published as a new revision of the same page id and route, based on `base_revision`.

- A change that leaves the page with actions or artifact tiles needs `confirmed: true`, which the agent sets only after the user agrees in the chat (`confirmation_required` otherwise).
- `set_page` and `set_tile` go through the same publish path as every other operation. A call that holds only `set_page`, `set_tile` and `set_tile_data` (a design call) keeps the stored layout tree of a page without rows byte for byte. On a page with rows, the call keeps the rows. For a page with rows, the engine derives the layout again from the rows and the size claims. An option can change a size claim, and the derived layout can then differ. A page that an older frame version stored gets the frame sizes of today, as after any change.
- JSON `null` cannot say "remove" in these tools, because the Lua runtime hands a null argument to the tool as an absent key. A header field is removed with `remove_header`, and an option with `remove_options`.
- `design_editable` is `true` in the read answer and the change answer for every page that the caller may change, also a page without rows.
- A page holds up to 30 tiles, in a build and after changes; a build or a change past 30 is refused with `too_many_tiles`. The limit of 12 different data entries stays, so 30 tiles need shared entries.
- A page with a stored layout tree and no rows (a hand-written layout, or one that `BuildDashboard` or `set_layout` wrote) takes one change call with these rules. `set_page`, `set_tile`, `set_tile_data`, `set_param` and `set_arg` work as on any page. `add_tile` and `remove_tile` change the set of tiles and take no row. `move_tile` and `set_main` are refused with `layout_not_editable`, and the message says to use `set_layout`. If the set of placed tiles is different after the call, the call must hold one `set_layout`, or it is refused with `layout_not_editable`, the field `layout` and the first changed tile named. The placed tiles are the tiles that a tree places: every tile except a header control. A header control has no place in a tree, so removing one needs no `set_layout` and leaves the tree as it was. `add_tile` never lists a tile in `header.controls`, so a `control.select` tile that it adds is an ordinary placed tile: the call needs `set_layout` with a panel for it. The new tree is checked against the final set of tiles, after all operations. The operations of a call apply in the order given, with two exceptions: every `set_tile_data` runs after the other operations, and `set_layout` runs last. The tool does not reorder anything else. The tool refuses an operation that names a tile or parameter that does not exist at that point. If a later operation in the call creates it, the message says so. `add_tile` goes before every operation that changes the new tile, and `set_param` goes before the `set_arg` that uses its parameter. (`remove_tile` of a tile followed by `add_tile` with the same id replaces the tile; `add_tile` followed by `remove_tile` of an id that the page already has is refused.) If one operation fails, nothing is published. The stored data entries do not depend on the order in which one tile is removed and a tile that shares its entry gets a new argument: no entry is left without a user, and the entry names can differ. A row field on `remove_tile` (`row`, `insert_row`, `position`, `main`) is refused with `invalid_change` and that field named. The change keeps every untouched setting with the JSON container types as stored (an empty object stays an object).
- `set_layout` on a page with rows turns it into a page with a layout and no rows in the same call: every setting of the page and of its tiles stays, and the rows are gone. `move_tile` and `set_main` in the same call are refused with `invalid_change`, and so is `add_tile` with a row field; `add_tile` and `remove_tile` without row fields, `set_param`, `set_arg` and the design operations work.
- When the change is refused with `revision_conflict`, the answer carries `current_revision`. It carries `current_page` (the page of section 10.1) only when the user also has the `view` right on the page; without it, the answer has the revision and no page content. The agent bases its next attempt on the current page, or asks the user.
- The success answer is `{ "ok": true, "id", "route", "url", "revision", "changes", "reply"? }`, plus `page`, `link` and `warnings` **only when the user also has the `view` right on the page**. Without it the answer is the publication metadata and the change summary, and no page content. Each operation of `changes` is checked by the engine in the schema `schemas/agent-tools.schema.json` (one branch for each operation; `set_arg` has exactly one of `param` and `value`). A failure is `{ "ok": false, "errors": [ { "page", "tile", "field", "code", "message", "current_revision"? } ], "hint", "current_page"? }`. The reply names what changed and links the page.

### 10.3 `CaptureDashboardPage`

Takes one image of a published page, drawn by a browser where the user is signed in and the page is open. The platform tool `ui_action_capture_visual` is not used: it needs an approval click for each image and does not reach a target inside a dashboard page.

The input (`$defs.captureInput` of the schema file) requires exactly one identifier, `page_id` or, when the id is unknown, `title`. The `width` must be a whole number from 364 to 1920. The usual widths are 1440, 1160, 768 and 390. The optional boolean `outline` defaults to `false`. The input must set `allow_unattended` to `true`. The agent sets `allow_unattended` only after the user allowed screenshots in this chat. The permission then stands for the rest of that chat. Without it the tool answers `capture_permission_required`. Any other width answers `invalid_width`.

Flow:

1. The tool reads the page as the user (the `view` right is needed). It makes a request id and asks the screenshot relay to open the request. The relay sends the topic `dash:capture` with `{request_id, page_id, width, revision}` to the hub of that user, the way live tiles get their messages.
   The app answers at once with `{ "stage": "accepted", "width", "revision" }` to `POST /api/v1/dashboards/capture/{request_id}`. It draws its requests one after the other and posts `{ "stage": "started", "width", "revision" }` when the drawing of a request starts. The endpoint answers `200`, or `404` or `409` when the request is over. After `404` or `409` the app skips the request and goes on with the next one. The tool waits 10 s for a tab that accepts, then up to 120 s in the queue, then 30 s for the drawing.
2. The dashboard app draws the board off screen at the requested width in inspect mode. It keeps the inspect bar and hides scrollbars on the capture board. It uses `modern-screenshot` to draw a JPEG at scale 1 and quality 0.85. A JPEG has no alpha channel, so the app fills the image with the background that the viewer sees behind the board. The app follows slots and shadow hosts to find the first opaque computed background above the board. It blends any translucent layer in front of that background over it. The next choices are the document background and then the theme surface `--p-content-background`. The browser reads the colours and does the blend on a 1x1 canvas. When the request asks for a theme other than the page theme, the page layers are skipped and the theme surface applies. If the decoded image exceeds 900 KiB, it retries at scale 1 and quality 0.7, then at scale 0.75 and quality 0.7. The app posts the first image within the cap as the same user to `POST /api/v1/dashboards/capture/{request_id}` with `image_base64`, `mime_type = "image/jpeg"`, `width`, `revision` and `cut_tiles`.
   If the app drops a queued request, it posts `{ "error": "capture_dropped", "reason": "queue_full" | "too_old", "width": <requested width>, "revision": <requested revision> }` to the same endpoint. The reason is `queue_full` when the queue is full or `too_old` when the request waits too long.
3. The endpoint accepts JPEG with prefix `/9j/` and PNG with prefix `iVBORw0KGg`. It also accepts the legacy `png_base64` payload. It answers `200` for the first answer of the owner of an open request. It returns `404` for a request that is unknown, belongs to another user or has expired. It returns `409` for a second answer or an answer for another width or revision. It returns `400` for an invalid payload and `413` for a request body above the transport limit.
   The app also posts `outline`, the page outline of that capture (`$defs.pageOutline` of the schema file), when the board wrote one. The endpoint keeps it when `version` is 1, `width`, `theme` and `revision` equal the capture's, `truncated` is a boolean and `text` is at most 12 KiB. Any other outline is dropped, and the answer is still `200` with the image. The body limit grows by 12 KiB for it.
4. The tool answers `{ ok, page_id, revision, width, cut_tiles, image_bytes, result, _images }`. With `outline: true` it adds `outline` when the app posted a valid one, and `outline_unavailable: true` when it did not. The image and the measurements are the same in both cases. With `outline: false` the answer is as before. `result` is a short text. `_images` holds one item `{ type = "image", source = { type = "base64", mime_type, data } }` with the MIME type of the accepted image.

When the request names a theme, the hidden board takes the theme variables that the document of the host sets for this theme, and each tile element gets its theme class.

The app also posts `contrast_findings`, at most 30 texts whose contrast is below the limit of WCAG 2 (4.5, or 3 for text of 24 px, and for bold text of 18.66 px): `{ tile?, part?, text, ratio, limit, color, background }`. A text of the page header has no `tile`. `color` and `background` are the colours that the viewer sees, after every translucent layer and opacity. One item stands for all texts of a tile part with the same two colours. The app leaves out a text whose ground is not certain (a picture, a blend mode, a filter, an inset shadow, a running transition, another element under it). On a gradient, the app reports a text only when it fails on each colour between the stops. Text inside a canvas, an SVG, an input or a pseudo-element is not measured. An app that cannot measure leaves the field out, and the image stands.

The app also posts `open_board_px`, the board width that the open window shows (0 when the window hides the board). The tool gives it as `board_width`. A polish run takes its first desktop image at this width when it is between 1000 and 1920 px, in place of 1160, and keeps the width to the end of the run. An app version that does not know this field cannot measure.

**Sizes without an image.** A request with `measure = true` asks for the sizes of one board width from 364 to 3840 px. The app draws and measures the board and posts the same fields with `measured = true` and no image. `fit_panels`, the design review and the polish round use it for the layout trees that no kept capture shows: each tree at the narrowest width where the board uses it, and the width of the open window. The relay keeps these sizes apart from the images. A page with no kept capture is not measured, because the permission of the user belongs to the captures.

Errors take the form `{ ok = false, errors = [{ code, message }] }`. The codes include `capture_permission_required`, `invalid_width`, `not_found` and `denied`. The tool returns `no_open_browser` if no tab accepts the request within 10 s. It returns `capture_failed` if the browser could not draw the board or gave no image within 30 s of the start. It returns `image_too_large` if the final capture attempt or submitted image exceeds 900 KiB decoded. It returns `capture_dropped` if the open tab dropped the queued request or the request's turn did not come within 120 s. A user without the `view` right gets no page content in any answer.

In a polish round, the capture tool retries `no_open_browser`, `capture_dropped` and `capture_failed` once after two seconds with a new request id. The new request goes to the end of the queue. When a round ends with a lost capture, the run takes one image by itself. If that works, it goes on with the next round. Two such rounds in a row end the run. If the retry is also dropped, the round ends with status `capture_dropped`. The round's `capture_dropped` count includes each dropped attempt, including a dropped retry. The round reports retries in `capture_retries` and unanswered attempts in `capture_lost`.

The agent compares page, revision and width in the bar of the image with what it published, and never uses the image of an older revision. The image stays in the session and is sent again with later steps, so the agent asks for few images: the widths that have a finding, and one final pass.

### 10.4 `ReviewDashboardPage`

A separate reviewer looks at the kept captures of one revision. The page agent does not grade its own page. The tool collects the evidence and makes one structured model call through `wippy/llm`, with the full `review-method` and `wow-rubric` guides, the page as `ReadDashboardPage` returns it, the measured findings and the images.

Input (`$defs.reviewInput` of the schema file): `page_id`; optional `widths` (default 1160 and 390; each a whole number from 364 to 1920); optional `themes` (`light`, `dark`; default the themes that were kept for each width); optional `request`, the owner's request, at most 2,000 characters. The tool needs the `view` right on the page. A user without it gets `denied` and no page content, and no image of another user is read.

The tool never takes an image. It asks the open window for the sizes of the other layout trees (section 10.3), reports cut text, hidden content, empty space and text with a low contrast in them as measured findings, and tells the reviewer the board width of the open window (`review.board_width`). It reads the images that the capture service kept for the current revision, width and theme of this user (15 minutes, at most 8 for each user). When one is missing, the answer is `{ ok = false, errors = [{ code = "missing_captures", ... }], page_id, revision, missing_captures = [{ width, theme? }] }`. The agent captures those views with `CaptureDashboardPage` and calls the tool again.

The answer is `{ ok = true, review, tokens }`. `review` is a `DesignReview`: `page_id`, `revision`, `widths`, `themes`, integer `beauty` and `task_fit` from 0 to 100, `findings` and `reviewer`. A finding is `{ tile?, severity, evidence, rule, fix }`. Only measured findings can be hard. The tool groups each finding by tile and rule and lists the widths and themes where it occurred. A text with a low contrast is the hard finding `low_contrast`, one for each tile part and theme, with the ratio and the two colours at each width. Hidden table rows include a count at each measured width. Rows behind a declared scroll viewport with a visible cue receive a soft finding. A repeated table column and an incorrect row count in the table title also receive soft findings. A band of KPIs without details or comparisons receives a `lone_numbers` finding when its content uses less than 40% of the band width. The finding is hard when one stats tile can read the KPIs from the same record point and binding, or when the page has a table or chart. Otherwise it is soft. KPIs placed in `bands.side` are exempt. A fixed text that holds a figure of the data receives the hard finding `static_figure`: the text stays the same when the data changes. The checked texts are the page title, the header texts, and the `label`, `eyebrow`, `caption`, `baseline_label`, `claim` and item labels of the tiles. A percent or a currency amount always counts, and another number of three or more digits counts when the data of the page shows that value now. Periods, years, small counts ("Top 10"), 100% and stated limits ("Target 95%") are allowed. `check_only` and a publish check give the same result as the warning `static_figure` with `tile`, `field` and `message`. A title, label or heading with a word about the inside of the system (storage, database, fallback, dataset, saved query, SQL, API, endpoint, JSON, workflow run or aggregation) receives the hard finding `internal_word`. A word that the user wrote is allowed: `design_check.user_words` lists it as `{ text, tile? }`, where `text` quotes the user and `tile` names the tile. A change of the layout keeps these words. Tiles with the surfaces `card` and `plain` on one page receive the soft finding `mixed_surfaces`. A chart or a KPI whose title only holds periods, small words and the name of its categories receives the soft finding `measure_unnamed`, unless the unit or a legend of two or more measures names the measure. A KPI whose `claim` only gives a direction beside its `baseline_label` receives the soft finding `claim_repeats`. A table of at most three columns and six rows that has a full row of a 1160 px board receives the soft finding `sparse_table`, unless it is the only tile or its data takes a filter. A stats tile without `layout: "list"` receives the soft finding `stretched_strip` when a table or a chart in its row is more than 60 px higher. The model adds soft findings. `tokens` is the `total_tokens` of the call; `tokens_unknown: true` stands in its place when the provider gave none. A finding with no `tile` is about the page or an area.

The review also gives the page type and an integer impact score from 0 to 100. The score is the sum
of W1 to W5 in `impact_parts`. It is at most 60 when `faults` is not empty. `faults` lists what a reader
sees at once, by the ids F1 to F9 of the `wow-rubric` guide, each with its evidence and its `tile`. Each
fault is also a soft finding with the rule `wow-rubric F1` to `wow-rubric F9`. The measured findings
`internal_word`, `raw_name` and `measure_unnamed` count as the faults F2, F5 and F9. `first_facts` names up to three `facts` that
a reader reads first, says with `right` whether they are the right ones, and gives the `reason`. Each part has a score of 0, 10 or 20 and its evidence. The
`boring_signals` list names observed signals by id, B1 to B10, with their evidence. Each of the one
to three `upside` moves names one tool operation and gives its reason. The reviewer refuses a reply
with missing rubric parts, a mismatched sum or malformed signals, moves, faults or first facts.

The model is the requirement `reviewer_model` (a model name or a class name, default `smart`). It must read images. A provider that raises an error on `structured_output` (the Codex adapter 0.1.1 has `generate` only) gets the same request through `generate`, with the schema in the prompt; the call is still made once. Errors: `invalid_review` (with `field`), `denied`, `not_found`, `missing_captures`, `no_vision_model`, `review_failed` and `review_invalid`. The text of a provider error is never returned.

### 10.5 Polish

The setting `polish_mode` decides who starts polish. With `auto` the module starts a run after `BuildDashboard` and `ChangeDashboardPage` published a page. A check, a version that polish published and a restored version start no run. The agent gives no goal. With `on_request` only `StartPolish` starts a run. With `off` no run starts.

The answer of the tool has the member `polish`: in each page of `BuildDashboard`, and at the top of `ChangeDashboardPage`. It is `{ state = "started", run_id, message }`, or `{ state = "not_started", message }` when a model is not available. It is missing when polish does not start by itself. A problem with polish never makes a publication fail.

- **One run for each version.** A second start for the same version of the page returns the same run. A start for a newer version stops the older run. `StartPolish` with `user_asked: true` replaces an active automatic run. After a run ended, the person can start a new one for the same version, and the module does not.
- **Browser.** A round uses a page from the [page opener](page-opener.md) of the host, then the open page of the person, and then it waits. An automatic run uses the page of the person only while the person allows it.
- **Waiting.** A run without a browser waits for 24 hours, from its last round or from its start. When the person opens the page, the run goes on with its goal, reviews, best version, rounds, minutes and tokens. The waiting time does not count as minutes. After 24 hours, after a stop and after a newer version of the page, it does not start again by itself.
- **Limits.** `StartPolish` with `continue_run_id` goes on with the same limits too, and `limits` can only lower them. A run that used a limit answers `limit_reached`. While another run works on the page, the answer is `run_active`.
- **Questions.** Nobody answers a question during a run, so the answer is no. The content stays, the next rounds do not ask again, and the status shows `question`.

`PolishStatus` takes `run_id`, or `page_id` for the newest run of the page. With `wait_seconds` from 0 to 45 it answers when the run changes, at the latest after this time. `browser` is `{ kind, name }` with the kind `user` or `server`. `server_browser` is `{ unavailable, message }` and tells why the page opener gave no page.

## 11. Changes in earlier versions

- In 0.0.1 the catalogue exists only as a Markdown prompt inside the dashboards trait (`src/agent/catalog.lua`), with a few fields per point and tile. There is no catalogue document, endpoint or tool. `BuildDashboard` already exists as a tool that any agent can include.
- New: the catalogue document and its schema, the endpoint, the `DashboardCatalogue` and `PreviewDataPoint` tools, the documentation entries, `diagnostics`, and the request changes of section 4.

### Surfaces, names and layouts

- The agent path: `BuildDashboard` takes `surface` and `name` on a tile and `name` on a page (section 4). `ReadDashboardPage` returns the page `name` and, for each tile, `name` and `surface`. It also returns the stored design and data settings. These include the footer, the layout of a page with no rows and `design_editable`. For each tile, it returns `emphasis`, `options`, `fields`, `state_display`, `details`, `filter`, `click_sets`, `actions`, `mapper` and `output` (section 10.1). The answer of `ChangeDashboardPage` carries the same page. `ChangeDashboardPage` gains the operations `set_page`, `set_tile` and `set_tile_data` (section 10.2). They change the page title, name, header and footer, the surface, name, emphasis, options, label and state display of one tile, and the data and fields of one tile, and they work on a page with a stored layout tree. `ChangeDashboardPage` also gains `set_layout` (section 10.2), which replaces the whole layout of a page with a layout of columns. On a page with a stored layout tree, `add_tile`, `remove_tile`, `set_param` and `set_arg` now work. On such a page, a call that changes the set of tiles must hold `set_layout`. `DashboardCatalogue` accepts the kind `surface`, and the trait's prompt lists at most 8 surface types (section 2.1). The schema `agent-tools.schema.json` describes the operation and the answer keys. Every change is additive.
- The catalogue gains the part `surfaces` and the record type `kickside.dashboards.surface` (section 2.1). The core declares `card` and `plain`. The schema `catalogue.schema.json` describes the part.
- The stored tile gains the optional `surface` and `name`, and the stored page gains the optional `name` (tile contract section 4.7). The schema `publish.schema.json` describes them. Every change is additive: a page stored by 0.0.4 validates, compiles and renders as before. Version 0.0.4 accepts and ignores an unknown key on a page or a tile. A page that another writer stored with a `name` or `surface` that the new rules refuse keeps its page view, and the new rules apply at its next publish (tile contract section 4.7).

- `BuildDashboard` takes `layout` in place of `rows` (section 4), and a page may hold up to 30 tiles (it was 12) with at most 12 different data entries. Every change is additive: a request with `rows` builds as before.
- `ChangeDashboardPage` takes `set_layout` (section 10.2). `add_tile` no longer requires `row` in its schema, because a page with a layout tree has none; the tool still requires it on a page with rows. A page with a stored layout tree was refused for `add_tile`, `remove_tile`, `set_param` and `set_arg` before; it now takes them under the rules of section 10.2. Every call that worked before works as before.

### Filters inside a query

- `BuildDashboard`, `set_tile_data` and `set_arg` take `{ "filter": "<name>" }` inside the argument `query`, with `"when_empty": "no_rows"` as an option (section 4.1). `set_arg` takes an object for `query` only. `ReadDashboardPage` returns the stored markers of a query as the filter form. `PreviewDataPoint` refuses a filter form with `invalid_args` and does not call the source (section 3.1). Every call that worked before works as before, with two exceptions. First, an object inside a `query` that is exactly `{ "filter": "<name>" }`, or exactly that with `"when_empty": "no_rows"`, was a fixed value, and it is now a filter. Second, `PreviewDataPoint` refuses such an object also as a whole argument.

### Version 0.0.12 changes

- A capture has the optional list `contrast_findings` (section 10.3). A capture without this list is valid.
- `ReviewDashboardPage` has the hard finding `low_contrast` (section 10.4).
- A capture that names a theme shows the theme variables of the host (section 10.3).

### Version 0.0.13 changes

- `BuildDashboard`, `set_tile_data` and `set_arg` take `{ "filter": "<name>" }` inside the argument `query` of a point, and `ReadDashboardPage` gives it back in this form (section 4.1).
- `PreviewDataPoint` refuses such a filter and asks for a fixed value (section 3.1).

### Version 0.0.3 changes

Version 0.0.3 changes this contract in these places.

- The publish request has `base_revision` and the idempotency key, and the answers `409 revision_conflict`, `400 base_revision_required`, `409 idempotency_conflict` and `202 accepted` (section 7).
- A multi-page build has a build id and is all or nothing (section 4).
- A page keeps its rows (section 8), and the two new tools `ReadDashboardPage` and `ChangeDashboardPage` read and change it (section 10).
- A hand-written layout gets the `slot_too_small` warning (section 9).
- How a host exposes the agent tools through its own trait, and the checkpoint threshold it needs (section 3). Text only.

### Version 0.1.0 changes

- `DashboardCatalogue` without `kind` returns an index (section 3.2).
- A title is unique for each owner. A new page gets a short code in its id and its route (section 4). `page_exists` has `page_id`, `url` and `link` when the page belongs to the caller.
- The answers of `BuildDashboard`, `ReadDashboardPage` and `ChangeDashboardPage` have `page_id`, `url` and `link`. The setting `kickside.dashboards:public_origin_env` names an environment variable. When its value starts with `http://` or `https://`, `url` is complete (the value without a slash at its end, then the path). Every other value, an unset variable, and a variable that the user may not read give a path.
- The first read of a page is part of the build and of the change (section 4).
