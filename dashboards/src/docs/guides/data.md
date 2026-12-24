<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Data points, sources and mappers

Tiles show data that other modules declare. The module itself ships no data and no mapper. The exact rules are in the [data point contract](../contracts/data-point.md), the [source contract](../contracts/source.md), the [mapper contract](../contracts/mapper.md) and the [real-time contract](../contracts/live.md).

## Declare a data point

A data point is a `function.lua` and a `registry.entry` of type `kickside.dashboards.point`. The entry declares the arguments, the output shape, the fields and an example:

```yaml
- name: total_fn
  kind: function.lua
  source: file://usage.lua
  method: total

- name: total
  kind: registry.entry
  meta:
    type: kickside.dashboards.point
    title: Total calls
    description: The number of calls, for one model or all models.
    func: app.usage:total_fn
    args_schema:
      type: object
      additionalProperties: false
      properties:
        model: { type: [string, "null"] }
    output:
      shape: scalar
      fields:
        - { name: value, type: number, role: measure, nullable: false }
    example:
      args: {}
      data:
        schema: kickside.dashboard_frame
        fields: [{ name: value, type: number, role: measure, nullable: false }]
        rows: [[440]]
```

The function gets its arguments in `input.args` and returns a frame, a table with the field list and the rows:

```lua
local function total(input)
    local args = input.args or {}
    local calls = count_calls(args.model)
    return {
        schema = "kickside.dashboard_frame",
        fields = { { name = "value", type = "number", role = "measure", nullable = false } },
        rows = { { calls } },
    }
end
```

The function runs as the person who views the page, so it can check that person's rights. The agent reads the title, the description and the example from the catalogue, so write them for a reader who does not know your data. Set `meta.catalog: false` on a point that the agent must not see, for example a test fixture.

## Output shapes

| Shape | Data | Rule |
| --- | --- | --- |
| `scalar` | frame | One `number` or `decimal` field and at most one row. A KPI tile reads it. |
| `series` | frame | A `date`, `time` or `number` field for the x axis, and at least one number field. A chart reads it. |
| `category` | frame | A `string` field and at least one number field. A bar chart or a doughnut reads it. |
| `table` | frame | At most 1,000 rows. |
| `options` | frame | A `value` field and an optional `label` field. A select control reads it. |
| `record` | object | A JSON object. |
| `schema` | any JSON | Valid against `output.schema`. |

The field types are `string`, `number`, `decimal`, `boolean`, `date` and `time`. A field that can be empty sets `nullable: true`, and the module sends an empty cell as JSON `null`.

## Read a source

A source is a declared function that returns rows. With the rows it says how current the data is, whether the rows are all of the data or a part, and how a consumer learns that the data changed. A source entry is a registry entry of type `kickside.dashboards.source` that reads many targets, for example the tables of a store or the saved queries of a database tool:

```yaml
- name: saved_queries
  kind: registry.entry
  meta:
    type: kickside.dashboards.source
    implements: kickside.dashboards:source
    title: Saved database queries
    description: Rows of a saved SQL query. List the queries, then read one.
    target_schema: { type: string, pattern: "^[a-z0-9_.:-]{1,128}$" }
    list: app.sources:saved_queries_list
    describe: app.sources:saved_queries_describe
    read: app.sources:saved_queries_read
    changes: { by: refresh, min_refresh_ms: 60000 }
    max_rows: 10000
```

Each function of a source runs as the caller and makes its own access checks. A source can also run grouping, sums and filters itself through the `query` read option, so that a grouped result is exact. The change mode `changes.by` is `version`, `refresh`, `signal` or `none`. Section 2 of the source contract lists every field, and section 5 explains the change modes.

## Change rows with a mapper

A mapper is a registry entry of type `kickside.dashboards.mapper` that names a function. It takes the rows of a source and returns a frame in the shape that a tile needs. For example, a mapper can group rows by month and sum a value, so that a chart gets a series. The module finds mappers by their type, and it checks the input and the output of each call. A mapper declares its parameters, its limits and at least one example with input and output.

A page names a declared mapper and sets its parameters. It never carries its own mapping code. The adapter module `kickside/dashboards` ships ready mappers, for example to group rows by day, week or month, to sum by a column, or to keep the top rows.

## Points that use a source and a mapper

A mapped point names a source and a mapper in its declaration, so every page that uses it gets the same shape:

```yaml
meta:
  type: kickside.dashboards.point
  title: Tokens by model
  source: app.usage:usage_rows
  mapper: app.mappers:sum_by
  mapper_params:
    by: model_id
    values: [prompt_tokens, completion_tokens]
  output:
    shape: category
    fields:
      - { name: model_id, type: string, role: dimension, nullable: false }
      - { name: prompt_tokens, type: number, role: measure, additive: true, nullable: false }
      - { name: completion_tokens, type: number, role: measure, additive: true, nullable: false }
```

An open point uses `mapping: open` and `rows_schema`. It reads any target of a source, so it cannot declare its fields once. Each page that uses an open point names the mapper, its parameters and the output fields that it expects in its data entry:

```json
"daily": {
  "kind": "function",
  "ref": "kickside.dashboards.data:rows",
  "args": { "source": "app.sources:saved_queries", "target": "signups" },
  "mapper": { "ref": "kickside.dashboards.data:bucket_by_time", "params": { "time": "created_at", "bucket": "day", "value": "*" } },
  "output": {
    "shape": "series",
    "fields": [
      { "name": "day", "type": "date", "role": "dimension" },
      { "name": "count", "type": "number", "role": "measure", "additive": true }
    ]
  }
}
```

The engine runs the source first and then the mapper, and it checks the mapped frame against the output that the page declared.

## Slow reads

A function that starts long work returns `{ computing = true, operation = <its token>, retry_after_ms = <ms> }`. The engine answers the tile with `computing` and its own token, and the tile reads again with the token later. The engine keeps a finished result for 10 minutes. A run ends with `timeout` after 15 minutes.

## Keep tiles current

A point can tell its tiles that its data changed. Declare `live` on the point, and choose one of these ways:

- A signal asks every person who has the point open to read it again. Call `live.signal(point_id, args)` of `kickside.dashboards:live` after your module changed the data.
- A stream sends a new result to the tiles. Call `live.push(point_id, args, data, opts)`. Streams replace the whole result of the tile.
- A version function is a cheap read-only function that returns a string or a number. The tile asks for the version every 3 seconds, as set by `kickside.dashboards:live_version_poll_ms`, and reads again when the version changes. Use it when the data changes in code that your module does not own. Name the function in `live.version`.

Only people who may view the page and have the point open get updates. A data module can also send change notices through the event system `kickside.dashboards.data`, so that tiles follow the change without a poll. Section 5 of the source contract describes them.

## Actions

An action is a registry entry of type `kickside.dashboards.action`. It declares its permission and the tile arguments that it accepts. It runs as the person who views the page, once for each action key. A page grants no right to run an action. A page with an action needs the consent of the person when an agent builds it. Section 6 of the data point contract describes actions.
