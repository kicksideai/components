<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Mapper contract `kickside.dashboards:mapper`

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

- Mappers do not belong to dashboards. Ready-made mappers are written as examples, dashboards can use them, and agents can choose them.
- The engine runs a point's source and then its mapper ("yes mapper"), so the catalogue shows which mapper a point uses.
- No reshaping code goes into `kickside/dashboards`. The demo application keeps its copies of the mappers in the local module folder `src/mock_mappers/` (namespace `mock.mappers`).
- Lua mappers written by agents come later.

## 1. What a mapper is

A mapper turns data from a source into the format a consumer needs, for example SQL rows into a chart's series frame. It is a pure function:
- it gets its input data, its parameters, the read's arguments and a small context;
- it returns the output data, or an error;
- it reads nothing else and changes nothing: no database, no network, no files, no registry and no clock.

Because a mapper is pure, the same mapper serves any consumer: a dashboard tile, a report, an export or another agent. Dashboards is the first consumer.

Purity is a code review rule. A mapper is a declared function in a reviewed module, like any other function.

## 2. The declaration

A mapper is a registry entry of type `kickside.dashboards.mapper` that names the function that does the work. Any module can declare mappers. Dashboards finds them in the registry by their type, so it needs no dependency on the module that ships them.

```yaml
- name: bucket_by_time
  kind: registry.entry
  meta:
    type: kickside.dashboards.mapper
    implements: kickside.dashboards:mapper
    title: Bucket by time
    description: Groups rows into day, week or month buckets of a time column and sums a value or counts rows, optionally per group. Gives a series frame.
    func: mock.mappers:bucket_by_time_func
    input_schema:
      type: array
      items: { type: object }
    params_schema:
      type: object
      additionalProperties: false
      required: [time, bucket, value]
      properties:
        time:   { type: string, description: The column with a date or timestamp }
        bucket: { enum: [day, week, month] }
        value:  { type: string, description: The column to sum, or "*" to count rows }
        group:  { type: string, description: Optional column to split by }
    output:
      format: kickside.dashboard_frame
    max_input_rows: 10000
    examples:
      - params: { time: created_at, bucket: day, value: "*" }
        context: { time_zone: UTC }
        input: [ { created_at: "2026-11-18T10:00:00Z" }, { created_at: "2026-11-18T11:00:00Z" } ]
        output:
          schema: kickside.dashboard_frame
          fields:
            - { name: day, type: date, role: dimension, nullable: false }
            - { name: count, type: number, role: measure, additive: true, nullable: false }
          rows: [["2026-11-18", 2]]
```

| Field | Required | Meaning |
|---|---|---|
| `implements` | yes | `kickside.dashboards:mapper`. |
| `title`, `description` | yes | For people and agents. The description says what goes in, what comes out and when to use it. |
| `func` | yes | The declared function that does the mapping (section 3). |
| `input_schema` | yes | JSON Schema of the input. Most mappers take rows: a list of objects. |
| `params_schema` | yes | JSON Schema of the parameters. `{ type: object, properties: {} }` when there are none. |
| `output` | yes | `format: kickside.dashboard_frame` for a frame, or `schema` with a JSON Schema. The consumer fixes the exact shape and fields (section 4). |
| `max_input_rows` | no | The most input rows the mapper accepts. Default 10,000. |
| `needs_all_rows` | no | `true` when the output is wrong on a part of the rows, as a sum or a ranking is. Default `false`. A mapper that only reshapes rows leaves it out. When the source's answer is `partial`, a consumer refuses such a mapping while an author builds with it (section 3). |
| `examples` | yes, at least one | Parameters, context, input and the exact output. The conformance test runs each example. Agents read them to learn the mapper. |

## 3. How a consumer calls a mapper

The consumer calls the mapper's function with one table:

```lua
{ rows = { ... },                 -- the input, valid against input_schema
  params = { ... },               -- valid against params_schema
  args = { ... },                 -- the read's arguments
  context = { time_zone = "UTC",
              output = { shape = "category", fields = { ... } } } }
```

- The function returns the output, or `nil` and a message.
- The mapper gets the rows without the source's `$meta` (source contract section 3). The consumer keeps the meta: a mapped result has the source's `data_as_of`, `completeness` and `warnings`, and a mapper cannot change them.
- When an author builds or changes a page, dashboards reads each input of each tile once. A tile whose source answers `partial` and whose mapper declares `needs_all_rows: true` is refused with the code `partial_rows` when the page chose the mapper, and gives a warning when the point declares it. Every other partial answer gives its warnings with the tile id. A read of a published page is not refused: the tile shows "Partial".
- `context.time_zone` is the page's time zone (specification section 5.1), or `UTC` when the page sets none.
- `context.output` is the output the consumer expects: for a point, its `output`; for a page that maps an open point, the page's `output`. A mapper can use it to refuse a combination it cannot serve, such as a sum over a field that is not additive. The consumer never needs rules about a particular mapper.
- An empty cell in the input or the output is the marker `{ ["$null"] = true }` (data point contract section 5.1), because a Lua list cannot hold `nil`.

What dashboards does, and nothing more:
1. finds the mapper entry by its id among entries of type `kickside.dashboards.mapper`;
2. checks the parameters against `params_schema` (at publish, and again at each read), the input against `input_schema` and the input size against `max_input_rows`;
3. calls `func`;
4. checks the output against `output`, and then against the consumer's own format (data point and tile contracts).

So dashboards contains no reshaping code: it calls a declared function and checks what goes in and comes out. A consumer may keep a mapped result and give it again while the source's version, the mapper, its parameters and the output stay the same (source contract section 6). A mapper therefore runs again when the version of its input changes. A failed mapper gives the consumer the error code `mapping_failed`. The message stays in the server log, except at publish and in preview, where the author gets it.

## 4. How a data point uses a mapper

A data point names its source function and its mapper. The source returns rows. The engine runs the source as the viewer, then the mapper, then the checks of the data point contract.

### 4.1 A declared point with a declared mapper

```yaml
- name: usage_by_day
  kind: registry.entry
  meta:
    type: kickside.dashboards.point
    title: Token use by day
    description: LLM tokens per day, split by model.
    source: app.usage:usage_rows          # returns rows of { day, model_id, tokens }
    mapper: mock.mappers:rows_to_frame
    mapper_params:
      fields:
        - { from: day, type: date, role: dimension }
        - { from: model_id, name: model, type: string, role: dimension }
        - { from: tokens, type: number, role: measure, unit: tokens, additive: true }
    args_schema: { type: object, properties: { model: { type: [string, "null"] } } }
    output: { shape: series, fields: [ ... ] }
    example: { args: {}, data: { ... } }
```

The catalogue shows the mapper and its parameters, so another agent can reuse the same mapper on another point. It does not show the source function, because the catalogue never shows function ids (discovery contract section 2).

### 4.2 An open point: each page picks the mapping

A module can offer raw rows and let each page choose how to map them. The declaration sets `mapping: open`, describes the rows and gives example rows:

```yaml
- name: usage_rows
  kind: registry.entry
  meta:
    type: kickside.dashboards.point
    title: LLM calls
    description: One row per LLM call with day, model_id, prompt_tokens, completion_tokens and duration_ms. Map it for your tile.
    source: app.usage:usage_rows
    mapping: open
    args_schema: { type: object, properties: { model: { type: [string, "null"] } } }
    rows_schema:
      type: array
      items:
        type: object
        properties:
          day: { type: string, format: date }
          model_id: { type: string }
          prompt_tokens: { type: integer }
          completion_tokens: { type: integer }
          duration_ms: { type: integer }
    example:
      args: {}
      rows: [ { day: "2026-11-18", model_id: "deepseek-v4.1-flash", prompt_tokens: 812, completion_tokens: 230, duration_ms: 2140 } ]
```

The page's `data` entry then names a declared mapper with its parameters, and the output it expects:

```json
"tokens_by_model": {
  "kind": "function", "ref": "app.usage:usage_rows",
  "args": { "model": { "$param": "model" } },
  "mapper": { "ref": "mock.mappers:sum_by",
              "params": { "by": "model_id", "values": ["prompt_tokens", "completion_tokens"] } },
  "output": { "shape": "category", "fields": [ ... ] } }
```

Rules for open points:
- **Only declared fields reach a mapper.** An open point's rows are data that the viewer sees, through preview or through a mapper that passes values on. The source must return only fields that the viewer may see; this is a code review rule for the source. In addition, the engine keeps only the properties that `rows_schema` lists, at any depth (nested object properties and array items), and drops every other field, before any mapper or preview gets the rows. A field that the module author did not list never leaves the server.
- **`rows_schema` uses plain `properties` and `items`.** A `rows_schema` with `$ref`, `allOf`, `anyOf`, `oneOf` or `not` anywhere is refused at declaration time (`invalid_declaration`), because the projection could not tell which fields such a schema allows.
- **Open columns (version 0.0.11).** A generic point whose columns depend on its arguments, such as a point that reads any source entry (source contract section 2), cannot list them. Its row items may declare `additionalProperties` with scalar types only: `{ type: object, additionalProperties: { type: [string, number, boolean, "null"] } }`. The projection then keeps every top-level property with a scalar value or an empty cell, and drops nested objects and lists. The source is then the only guard of which fields leave the server: it must return only columns that the caller may read (source contract section 7). Listed `properties` keep the rule above.
- Only a point declared with `mapping: open` accepts a mapper from the page. Any other point refuses one at publish.
- A page's `mapper` names a declared mapper. A page cannot carry its own mapping code.
- When the page is published, the engine checks the parameters, runs the mapper on the declaration's `example.rows`, and checks the output against the page's `output` and the tile's slots. A failure stops the publish and returns the mapper's message.
- **Open columns at publish (version 0.0.11).** For a point with open columns, the columns of the real target are not known at publish, and the example rows have other columns. So the engine runs the mapper on an empty row list instead of `example.rows`. The parameter, output and tile slot checks stay. A mapper checks missing columns only when it has rows (section 6), so the preview of the real target checks the columns (catalogue contract).
- The page stores the mapper id and its parameters. At each read, the engine checks that the mapper still exists and gives `mapping_failed` when it does not.
- The engine does not support streams on points with a mapper (real-time contract section 1).

## 5. Mapping code written by agents (later)

An agent maps data by choosing a declared mapper and setting its parameters.

A later version can let an agent write its own mapping code. It would not run inside dashboards. The mapper module would offer it as one more declared mapper, for example one that takes Lua text as a parameter and runs it in a sandbox. Before that, the runtime must be able to limit such code's time and memory: Wippy's `eval_runner` today only limits scheduler steps, which does not stop a loop from using too much time or memory.

## 6. Default mappers

These mappers are not part of dashboards. They ship in the adapter module `kickside/dashboards` (namespace `kickside.dashboards.data`), and any module adds more by declaring entries of type `kickside.dashboards.mapper`. Version 0.0.2 shipped them in the demo application (`src/mock_mappers/`, namespace `mock.mappers`), which keeps its copies. The demo's own points use these mappers instead of its private recipes.

Their rules:
- **Values.** They sum and compare `number` values only. A `decimal` value, or a value of the wrong type, gives `mapping_failed` that names the column. An empty or missing value is left out of a sum and of a count of a column, and counted by a count of rows (`*`).
- **Empty input.** No rows gives a frame with the output fields and no rows, which the consumer shows as `empty`. `first_row_to_record` gives an empty record.
- **Missing columns.** When the input has rows, a column named in the parameters that is missing from every row gives `mapping_failed`. With no rows, nothing is checked.
- **Time.** A date or timestamp column is bucketed in `context.time_zone`. A week starts on Monday. Every bucket, including a month, is named by its first day as a `date` value, `YYYY-MM-DD`, so a month bucket is `2026-11-01`.
- **Fields.** Sums and counts are `additive: true` and `nullable: false`. `rows_to_frame` takes `nullable` for each field from its parameters (default `false`): a missing value becomes an empty cell in a nullable field, and gives `mapping_failed` in a field that is not nullable.

| Mapper | Parameters | Output and order |
|---|---|---|
| `rows_to_frame` | `fields`: list of `{ from, name?, type, role?, unit?, additive?, nullable? }` | A frame with those columns, in that order. Rows stay in input order. Covers tables, options, series, categories and single numbers. |
| `bucket_by_time` | `time`, `bucket` (day, week, month), `value` (a column or `*`), optional `group` | A series frame: the bucket, the group when given, and the sum or count. Rows are sorted by bucket, then by group in byte order. |
| `sum_by` | `by`, `values` (columns to sum) | A category frame with one row per value of `by`, sorted by that value in byte order. |
| `top_n` | `by`, `value`, `n` (1 to 100), optional `other` | A category frame with the `n` names that have the largest `value`, largest first. Rows with the same name are summed first when the output field is additive; a repeated name with another field gives `mapping_failed`. Names with equal values keep their input order. With `other: true`, a last row named "Other" holds the sum of the remaining names. |
| `first_row_to_record` | optional `fields` to keep | A record built from the first row. |

A source value may be summed only when its field is additive. `top_n` with `other: true` reads `context.output`, and fails with `mapping_failed` when the value field there is not `additive: true`. Publish runs the mapper on the example rows, so such a page is refused at publish, and the engine needs no rule of its own for `top_n`.

`bucket_by_time`, `sum_by`, `top_n` and `project_series` declare `needs_all_rows: true`.

Each default mapper ships at least three examples, including an empty input and a tie.

## 7. Conformance

- Every declared mapper's examples give exactly their stated output.
- Parameters outside `params_schema`, input outside `input_schema`, or more than `max_input_rows` rows: the mapper does not run, and the result is `mapping_failed`. At publish, bad parameters stop the publish.
- A mapper whose output is outside its `output`, or outside the consumer's format, gives `format_mismatch`.
- A field of an open source that `rows_schema` does not list never reaches a mapper, preview or the browser. A fixture source returns such a field, and the test checks every response.
- Open columns: a fixture point with scalar `additionalProperties` passes columns that it does not list, drops a nested object and a list, and a point with listed `properties` behaves as before.
- A build with an open point whose source answers `partial` and a mapper with `needs_all_rows: true` is refused with `partial_rows`. With a mapper without this field, the page is built and the answer holds the warnings of the source with the tile id.
- A mapped result keeps the source's `completeness` and `warnings`. A kept result is given again only while the source's version, the mapper, its parameters and the output are the same.
- A page that gives a mapper to a point without `mapping: open` is refused at publish.
- A page that maps a point with open columns and names columns that its example rows do not have is accepted at publish. A fixture with database and API columns other than those of the example passes preview, publish and read.
- A page that uses `top_n` with `other: true` is refused at publish when its output field is not `additive: true`, and accepted when it is. The refusal comes from the mapper through `context.output`, not from a rule in dashboards.
- A page whose `mapper` holds code instead of a mapper id is refused at publish.
- `kickside/dashboards` contains no mapper entry and no mapping code: a check over the module's registry entries and sources finds no entry of type `kickside.dashboards.mapper`.
- The demo's points use the example mappers, and the demo's browser tests pass with the same values as before.

## 8. Changes in earlier versions

- Specification section 4.4 says that the dashboard module contains no mapper. That stays true: the default mappers live in the adapter module, and dashboards only calls a mapper that a point or a page names and checks its input and output. Specification v6.10 changes section 4.4 to say this.
- The default mappers (`rows_to_frame`, `bucket_by_time`, `sum_by`, `top_n`, `first_row_to_record`) ship in the adapter module `kickside/dashboards`, not in `kickside/dashboards`. Any module adds more mappers by declaring entries of type `kickside.dashboards.mapper`, which the catalogue and the read path find by type.
- The demo's `demo.actor.recipe` entries and the `demo.actor:resolve` function are replaced by sources, the example mappers and open points.
- Version 0.0.11: open columns (section 4.2) and their publish check on an empty row list, the meta that a mapper keeps (section 3) and the reuse of mapped results by the source's version (section 3).
