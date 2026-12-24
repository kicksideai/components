<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Build a page by hand

A page is a JSON document, the page spec. A person writes the spec, publishes it through the API, and changes it with the revision that they read. The exact fields are in the [data point contract](../contracts/data-point.md), the [tile contract](../contracts/tile.md) and section 7 of the [discovery contract](../contracts/discovery.md).

## The parts of a spec

```json
{
  "spec": "kickside.dashboard_page",
  "publish": true,
  "id": "model_usage",
  "title": "Model usage",
  "route": "/model-usage",
  "params": {
    "m": { "type": "select", "label": "Model", "from_path": 0, "options": { "data": "models" } }
  },
  "data": {
    "total": { "kind": "function", "ref": "app.usage:total", "args": { "model": { "$param": "m" } } },
    "by_day": { "kind": "function", "ref": "app.usage:by_day", "args": { "model": { "$param": "m" } } },
    "models": { "kind": "function", "ref": "app.usage:models", "args": {} }
  },
  "tiles": {
    "calls": { "type": "kpi", "data": { "main": "total" }, "fields": { "value": "value" }, "options": { "label": "Calls" } },
    "pick": { "type": "control.select", "param": "m" },
    "trend": { "type": "chart", "data": { "main": "by_day" }, "fields": { "x": "day", "y": ["calls"] }, "options": { "label": "Calls by day" } }
  },
  "rows": [["calls", "pick"], ["trend"]]
}
```

- `id`, `title` and `route` name the page. The id is the name of its `view.page` entry. A title is unique for each owner.
- `params` are the page parameters. A `select` parameter takes its choices from a data entry, here `models`, and `from_path: 0` reads its value from the first path segment after the route, so a link can open the page with a choice made.
- `data` holds the data entries. Each entry names a data point in `ref` and its arguments in `args`. The marker `{ "$param": "m" }` puts the value of a parameter into an argument. An entry can also name a mapper and the output shape that the tile needs, as the [data guide](data.md) shows.
- `tiles` holds the tiles. `type` is the tile type, `data.main` names the data entry, `fields` maps the fields of the data to the inputs of the tile, and `options` sets the label and the look. `emphasis` can be `hero`, `default` or `quiet`.
- `rows` lists the tiles row by row. The engine builds the layout from the sizes that each tile claims. A slot can be `{ "tile": "trend", "emphasis": "high" }` to mark the main tile of a row.

`app.usage:total`, `app.usage:by_day` and `app.usage:models` stand for data points of your app.

## Header, footer and page CSS

A page can have a header with a short context line and controls:

```json
"header": {
  "eyebrow": "AI usage",
  "subtitle": "Selected model: {m}",
  "badge": "Demo data",
  "controls": ["pick"]
},
"footer": "quiet"
```

The subtitle puts the current value of a parameter in place of `{m}`. A header control is a `control.*` tile that is bound to a parameter. Leave it out of `rows` and of every layout. `footer` is `full` (the default), `quiet` or `report`. `quiet` shows one short line, for example "Updated 3 min ago", and `report` shows one update time for the whole page.

A page can carry CSS for itself only, in `style.css`. The rules start inside the board, and they select a tile with `[data-tile-name="<name>"]`. The [page CSS contract](../contracts/page-css.md) lists the selectors, the style variables that the tiles read, and the rules that the module refuses.

## Rows or a layout

A page with `rows` lets the engine size every row. By default each row takes the height of its content in the browser, at each width.

A page can instead give its own `layout`, a tree of columns and panels. Use it when the rows cannot express the arrangement. A page with a `layout` keeps no rows, so `ChangeDashboardPage` cannot move a tile on it by row. A hand-written layout can publish with `slot_too_small` warnings. Each warning names the tile, the board width, the axis and the sizes in pixels, and the publish still happens. Enlarge the slot that the warning names. `layout.row_height: fixed` keeps the stored heights, for example for a wall display, and the engine then checks the heights too.

## Publish

Send the spec to `POST /api/v1/dashboards/pages` as a person with `dashboards.publish` on `kickside.dashboards:pages`. Lua code calls `publish.publish(raw, opts)` of the library `kickside.dashboards:publish`, where `raw` is the JSON body.

A published page answers `200` with `id`, `route`, `entry_id` and `revision`. The answer can also have `warnings`, for example `slot_too_small`. A spec that does not pass the checks answers `400 invalid_spec` with the field and the reason, and nothing is stored.

## Change a page

To change a page, read it, change the spec and send it again with `base_revision`, the revision that you read. The check and the write are one database transaction.

| The page | `base_revision` | Answer |
| --- | --- | --- |
| exists | the current revision | published, and the revision goes up by one |
| exists | an older revision | `409 revision_conflict` with `current_revision`, and nothing changes |
| exists | missing | `400 base_revision_required` |
| does not exist | missing or 0 | published as a new page |

Of two changes based on the same revision, only one succeeds. Read the page again before the next try.

## Retry a publish

Send a retry key in the header `Idempotency-Key`, or in the body as `idempotency_key`, when a publish may need a retry. A key has 1 to 128 characters from `A-Z a-z 0-9 _ . : ~ -`. It belongs to the person for 24 hours.

- A retry with the same key and body returns the stored answer, with its status, and publishes nothing again.
- A retry while the first request still runs answers `202 accepted` with `{ "state": "applying", "idempotency_key": "<key>" }`.
- A different body with the same key answers `409 idempotency_conflict`.

When the page service does not answer within 10 seconds, the publish answers `202 accepted` with the key. The page can still be saved, so retry with the key to get the final answer. Do not treat `202` as a failure.

## Publish several pages together

Lua code can stage several pages and make them live together:

1. Call `publish.begin_build(build_id, request_hash, page_count)`. It returns `state: "new"` and a `build_token`, or `state: "committed"` and the stored result of an earlier try.
2. Call `publish.publish(raw, { build_id = build_id, build_token = token })` for each page.
3. Call `publish.commit_build(build_id, token)` to make every page live in one transaction, or `publish.abort_build(build_id, token)` when something failed.

Hash the request with `staging.request_hash(request)` of `kickside.dashboards:staging`. A staged page reserves its id, title and route, but nobody can open it before the commit. The module removes a build that was not committed after 600 seconds.

## Look at a page at a fixed width

Add `~inspect-<px>` as the last segment of a page route to draw the page at a fixed board width, for example `/model-usage/~inspect-768`. The width is a whole number from 364 to 3840. The first line of the board names the page, the revision, the width and the theme, and it lists the tiles whose content is cut.

## Read limits and refresh

Every person who can open a page can refresh one tile or the whole page. A read that takes long answers `computing` with an operation token, and a later read with the token follows the same run. A run ends with `timeout` after 15 minutes. Reads are limited to 10 a second for each person and page, with a burst of 60. A refused read answers `429 rate_limited`.
