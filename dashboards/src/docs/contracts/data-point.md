<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Data point contract `kickside.dashboards:data_point`

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

This contract is the tile's REST side: how a module declares data for tiles, how a tile reads it, and what comes back. It builds on the dashboards specification v6.9, sections 4, 6 and 7, and on the code of version 0.0.1 (`src/read_point.lua`, `src/run_action.lua`, `src/shape.lua`). The tile side is in [tile.md](tile.md), real-time updates are in [live.md](live.md), mappers are in [mapper.md](mapper.md), and what a source returns with its rows (data age, partial results, versions and change modes) is in [source.md](source.md).

## 1. What a data point is

A data point is data that a tile can show. A module declares it in a registry entry, so it passes the module's normal code review. A page names the points it uses, and a tile reads a point through an engine URL that names the page and the point, never the function behind it.

A point only reads. It runs whenever a page loads or an argument changes, so it must be safe to repeat. A change of data goes through an action (section 6). The engine cannot enforce this, because Wippy functions have no read-only flag, so it is a review rule.

### 1.1 The methods of the specification

Specification section 4.2 gives this contract five methods. The table shows how the engine provides them.

| Method | How it works |
|---|---|
| `list` | The catalogue (discovery contract) lists all declared points. |
| `describe` | The catalogue entry of a point: its arguments, output, example and real-time settings. |
| `resolve` | The read endpoint (section 4), one point per request. The batch form waits until a caller needs it. |
| `invoke` | The action endpoint (section 6). |
| `refresh` | The refresh controls of the tile contract (section 4.6) read through the same endpoint, with the operation token for a computing input (section 4.5). |

Specification section 4.1 makes point kinds bindings, so that a new kind needs no engine change. The engine supports only the `function` kind. The binding interface for other kinds, such as Kickside workflows, is written when the first such kind is built.

## 2. The declaration

```yaml
- name: usage_by_day
  kind: registry.entry
  meta:
    type: kickside.dashboards.point
    title: Token use by day
    description: LLM tokens per day, split by model. Optionally for one model.
    func: app.usage:by_day
    args_schema:
      type: object
      additionalProperties: false
      properties:
        model: { type: [string, "null"] }
    output:
      shape: series
      fields:
        - { name: day, type: date, role: dimension, nullable: false }
        - { name: model, type: string, role: dimension, nullable: false }
        - { name: tokens, type: number, role: measure, unit: tokens, additive: true, nullable: false }
    example:
      args: { model: null }
      data:
        schema: kickside.dashboard_frame
        fields: [ ...as in output.fields... ]
        rows: [["2026-11-18", "deepseek-v4.1-flash", 120400]]
    live_read: true
    live:
      refresh_ms: 60000
```

| Field | Required | Meaning |
|---|---|---|
| `title` | yes | A short safe name. Tiles show it as the source of the data. |
| `description` | yes | What the point returns and when to use it, in at most 300 characters. Agents choose points by this text. |
| `func` | one of three forms | A declared function that returns the data in the point's output format (section 3). It may add meta (source contract section 3). |
| `source`, `mapper` and `mapper_params` | one of three forms | A declared function that returns rows (source contract section 3), and a ready-made mapper with its parameters that turns them into the output format. See the mapper contract. |
| `source`, `mapping: open` and `rows_schema` | one of three forms | A declared function that returns rows (source contract section 3), described by `rows_schema`, which each page maps with a declared mapper and its parameters. Its `example` holds `args` and `rows` instead of `data`. See the mapper contract. |
| `args_schema` | yes | JSON Schema of the arguments, an object. `{ type: object, additionalProperties: false, properties: {} }` when there are none. |
| `output` | yes | The output format: `shape` and, for frame shapes, the `fields` it returns; for `shape: schema`, the `schema`. For `mapping: open`, the output is set per page. |
| `example` | yes | One set of arguments and the data they return. Agents read it, and the conformance test checks it against `output`. |
| `live_read` | no | `true` when the function reads its source at call time. The engine then sets `data_as_of` to the read time, with the basis `live_read`, unless the result's `$meta` gives a time (source contract section 4). |
| `live` | no | How the point's data changes: a version function, a timed refresh, a live signal or a stream (real-time contract section 3; source contract section 5). |
| `deadline_ms` | no | How long a read may take before the engine answers `failed` with `timeout`. Default 10,000. A longer job uses a slow result (section 4.4). |
| `catalog` | no | `false` hides the point from the catalogue, for test fixtures. |

`output.fields` lists every field of the frame in order, with the field rules of specification section 6.2: `name`, `type`, `role`, `nullable`, and optionally `unit` and `additive`.

A generic point, one that reads any table chosen by its arguments, cannot declare its output fields once, because they depend on the table. Declare it with `source`, `mapping: open` and `rows_schema`, and ship a mapper that turns its rows into a frame. Each page then names that mapper and declares the output fields it expects. As for any open point, the catalogue check validates the declaration's example rows against `rows_schema`; at read time the engine projects the rows through `rows_schema`, checks them against the mapper's `input_schema`, and checks the mapped frame against the page's output. An adapter module's point that reads any source entry (source contract section 2) follows this pattern, with open columns (mapper contract section 4.2).

## 3. The function

The engine calls the point's function under the viewer's own identity, with one table:

```lua
{ args = { model = "x" },       -- validated against args_schema
  point_id = "app.usage:usage_by_day",
  point_meta = { ... },         -- the declaration's meta
  operation = nil }             -- set only when following a slow result (section 4.4)
```

The function returns the data, or `nil` and an error. Its error text stays in the server log and never reaches the browser. The viewer sees the fixed message for `source_error`. The function's own access checks apply, because it runs as the viewer.

A function or a source that refuses the viewer returns `nil, errors.new({ kind = errors.PERMISSION_DENIED, details = { code = "denied" } })`. The engine answers that with `denied` (403) and drops no text into the answer, so the tile removes the data instead of keeping it under the `keep` preference. (A bare table `{ code = "denied" }` is not an error value to the runtime.) A source error whose text names a deadline or a timeout ("deadline", "timeout", "timed out" or "context canceled") is `timeout`, as when the read deadline ends the call. Every other error is `source_error`.

A function or a source that refuses a query because the query is wrong returns `nil, errors.new({ kind = errors.INVALID, message = "<one sentence>", details = { code = "invalid_query" } })`. The sentence says what is wrong and what is allowed, for example "The field amount2 does not exist. Fields: date, amount, category." Only the agent that builds a page sees it: the preview tool and the first read of a build give it as the `message` of the error (discovery contract sections 3.1 and 4). The `code` stays `source_error`, so a reader that handles `source_error` keeps working, and the sentence is the only change. A viewer never sees the sentence. The read endpoint, a live subscription and the stored record of a slow result keep the fixed message and carry no text of the source. Every other error keeps the fixed message too, also `invalid_query` with another kind and another code with the kind INVALID. The text comes from a source, so the core checks it. If the text is not valid UTF-8, the fixed message stays. The core replaces each control character and line break with a space. It cuts the text at 300 characters at a character boundary and hides function ids. The rule is one function (`source_sentence`). The error must be an error value. A function that calls another function and returns its error keeps the kind and the details through any number of calls. A bare table is not an error value to the runtime.

A `source` function has the same calling form and returns rows: a list of objects, as a SQL query returns them. The mapper then makes the output.

A function and a source may return the `$meta` envelope of the source contract (section 3) in place of the bare value: the data age, `completeness`, `warnings`, the `version` of the data and the change mode of these arguments. The engine removes the envelope, checks and maps the inner value as before, and puts the meta into the result envelope (section 4.2). A malformed envelope or meta fails the read with `source_error`; the reason goes to the server log only. The preview tool shows the same meta (discovery contract section 3.1).

## 4. Reading a point: the tile's REST interface

### 4.1 The request

```
GET /api/v1/dashboards/pages/{page}/points/{point}?args=<JSON object>&operation=<token>
Authorization: Bearer <viewer token>
```

- `{point}` is the page-local name from the page's `data`, not the declaration id.
- `args` is one JSON object in the query, at most 8,192 bytes. The page's `data` entry gives each argument either a fixed value or a page parameter (`{ "$param": "<name>" }`). The request may send:
  - an argument bound to a parameter, with the parameter's current value;
  - an argument with a fixed value, which the engine replaces with the page's value. The board sends the whole argument object, so this is allowed and changes nothing.

  Any other key is refused with `invalid_args`.
- `params` is the other way to send the page's parameter values (section 4.1.1). It is one JSON object, at most 8,192 bytes. A request never has `params` together with a key in `args`. An empty `args` object is allowed, and the tile helper sends one.
- `operation` is present only when the tile follows a slow result.
- The tile gets the URL from its `data-sources` attribute. A tile never builds it.

The engine then:
1. checks that the page is published and the viewer may view it;
2. finds the point in the stored page and its declaration in the registry;
3. merges and validates the arguments;
4. calls the function (and the mapper) as the viewer;
5. checks the result against the point's output and against every tile on the page that reads this point (tile contract section 4.3);
6. returns the result envelope.

### 4.1.1 Parameters in a stored query

A point with `source` and `source_arg` can put a page parameter inside the stored argument `query`. The member is an object `{ "$param": "<name>", "when_empty": "no_rows" }` that stands as a member of an item of a list, for example the `value` of a filter. The list has no `null` item, because the engine makes the list again and would lose it. (A `null` at the end of a list is already lost when the page is stored, as in every stored list.) `when_empty` is optional and has one value, `no_rows`. The place must be one that the source entry declares in `param_places` (source contract section 2.1). The argument that `source_arg` names holds the id of the source entry as a fixed text, because the engine looks the places up there. A point with a `func` takes no such member, and `$event` is not allowed in the `query`. Publication refuses a page that breaks one of these rules. It refuses an undeclared parameter or one whose type does not fit the type that the source allows at the place (see below). It also refuses a default that does not have the type of its parameter, a source entry without a `query_schema`, or a `when_empty` on a point whose output cannot make an empty answer. A frame output needs its list of `fields` for that, an output of the shape `record` needs nothing, and an output of the shape `schema` cannot make one.

Publication compares the types when it can follow the `query_schema` from `query` to the place through plain `properties` and `items`, and reads `type` there, also in the branches of `oneOf` and `anyOf`. A parameter of the type `number` fits `number` and `integer`. When the schema describes the place in another way, for example with `$ref`, publication accepts the page, and each read checks the value.

A page like this is read with `params`. Its `args` is absent or an empty object:

```
GET /api/v1/dashboards/pages/{page}/points/{point}?params={"owner":"anna","day":null}
```

`params` holds only names that the page declares, each once. The type of the parameter decides the value:

| Type | Value |
| --- | --- |
| `select`, `string` | A text. |
| `date` | A calendar date as a text, `YYYY-MM-DD`. |
| `number` | A finite number. |
| `boolean` | `true` or `false`. |

Every type also takes `null` and `""`, which mean that the viewer has no value. A name that is not declared, a duplicate name, a value that is a list or an object, and a value of the wrong type give `400 invalid_args` with the field `params` or `params.<name>`. The source is not called. A request that has `params` and also any `args` key gets `invalid_args`. The same holds for a page with a parameter in its `query` and a request with any `args` key. A page with no such member keeps the request of section 4.1 and the same answer as before. One value can stand in several places. All values of one request together, counted once for each place, have at most 65,536 bytes. A request with more gets `invalid_args` with the field `params`.

The value of each parameter is chosen in this order:
1. A name that is missing gets the default of the parameter. A default of `""` counts as no default.
2. `null` and `""` are empty. `false` and `0` are values.
3. An item of the list that holds an empty value is removed, and the list has no hole. An empty list stays a list. If an item holds two members and one is empty, the item goes.
4. A marker with `when_empty: "no_rows"` that is empty gives no rows (section 4.1.2).
5. A whole marker (`"limit": { "$param": "cap" }` as an argument) that is `null`, or is missing with no default, leaves the argument out. An empty text is passed on.

When no marker with `when_empty` is empty, the engine then checks the resolved `query` against the `query_schema` of the source entry, with each empty list as a list and each empty object as an object. A refusal is `invalid_args` with the field `query`. A source entry that has lost its `query_schema` gives the same refusal, also for values that give no rows. The engine does this before it calls the source, the version function or the mapper.

### 4.1.2 No rows

When a marker with `when_empty: "no_rows"` is empty, the engine does not call the source, the version function or the mapper. It answers `200` with `state: "empty"` and the declared output with no rows: a frame with its fields and `rows: []`, or an empty object for the shape `record`. `data_as_of` is the time of this answer, as `computed_at` is, and `data_as_of_basis` is `fetched`, also for a point with `live_read: true`, because no source was read. The answer has no `args` and no `live.version`, and the engine keeps no result for it. The engine still checks that the source entry exists, allows the places and has a `query_schema`. It does not check the arguments and the `query` against their schemas, because no source gets them. A version request (`version=1`) for these values answers `{ "state": "version", "version": false }`. A tile that has no rows shows its empty state.

### 4.2 The result envelope

```json
{ "point": "by_day",
  "state": "ready",
  "data": { "schema": "kickside.dashboard_frame", "fields": [], "rows": [] },
  "computed_at": "2026-11-19T12:00:00Z",
  "data_as_of": "2026-11-19T12:00:00Z",
  "data_as_of_basis": "live_read",
  "source_title": "Token use by day",
  "args": { "model": null },
  "completeness": "complete",
  "warnings": [],
  "live": { "refresh_ms": 60000 } }
```

| Field | Meaning |
|---|---|
| `point` | The page-local point name. |
| `state` | `ready`, `empty`, `computing`, `failed` or `denied`. |
| `data` | Present for `ready` and `empty`. In the point's output format. |
| `computed_at` | When the engine got this data from the source. For a last good result that a `computing` answer carries, the time when that result was stored (section 4.4). |
| `data_as_of` | How current the data is. Always present when the result has data (source contract section 4): the source's `$meta.data_as_of`, else the read time for a `live_read` point, else `computed_at`. |
| `data_as_of_basis` | The values `source`, `live_read` and `fetched` tell where `data_as_of` came from. The full tile footer shows "Data as of 09:30" for `source`, "Live data, read 10:05" for `live_read` and "Updated 10:05" for `fetched`. The tooltip gives both times. With page `footer: quiet`, each tile shows a relative time from `data_as_of`. With `footer: report`, the page shows one line, "Updated 3 min ago", from the content tile with the oldest read. A tile with the basis `source` counts with the time of its last good read (page component contract). |
| `source_title` | The point's `title`. |
| `args` | The argument values behind the result. |
| `completeness` | `complete` or `partial`. `complete` unless the source's `$meta` says `partial` (source contract section 3.1). A mapped result keeps the source's value. The tile shows "Partial". With page `footer: quiet`, the word is only in the tooltip of its refresh control. |
| `warnings` | A list of `{ code, message }` from the source's `$meta`, such as `{ "code": "row_cap", "message": "Only the first 1,000 rows are shown" }`. Empty otherwise. The tile shows the messages in the tooltip of its refresh control, and after "Partial" in the full footer. |
| `live` | The point's real-time settings, with any topic already filled in for these arguments (real-time contract). |
| `error` | For `failed` and `denied`: `{ code, message, input?, field? }`. `message` is a fixed safe text. |
| `operation`, `retry_after_ms`, `stale` | For `computing` (section 4.4). |

JSON note: the runtime's JSON encoder cannot write null inside an object, so the engine leaves out keys whose value is null. A reader treats a missing key as null. Empty cells inside frame rows are different: they travel as real JSON `null` (section 5.1).

### 4.3 States, HTTP status and error codes

| Situation | HTTP status | `state` | `error.code` |
|---|---|---|---|
| Data returned | 200 | `ready` | |
| Frame with no rows, or record with no fields | 200 | `empty` | |
| Slow result still running | 200 | `computing` | |
| The function failed | 200 | `failed` | `source_error` (the fixed message; the preview of a wrong query shows the sentence of the source, section 3) |
| The data does not match the output or a tile | 200 | `failed` | `format_mismatch`, with `input` and `field` |
| The mapper failed | 200 | `failed` | `mapping_failed` |
| The read took longer than `deadline_ms` | 200 | `failed` | `timeout` |
| A slow-result token is unknown or expired | 200 | `failed` | `expired` |
| A value for the artifact tile (a record field of its input) breaks the tile's rules (tile contract section 4.5) | 200 | `failed` | `invalid_options`, with `input` and `field` |
| The preview tool's answer cannot be cut to 64 KiB (discovery contract section 3.1) | | `failed` | `too_large` |
| Too many reads: more than the token bucket per viewer and page allows (10 reads per second on average, a burst of up to 60, so a page of 30 tiles with change notices can read each tile twice when it loads) | 429 | `failed` | `rate_limited` |
| Bad arguments | 400 | `failed` | `invalid_args`, with `field` when known |
| The declaration is missing | 400 | `failed` | `undeclared` |
| The viewer may not view the page | 403 | `denied` | `denied` |
| Unknown page or point | 404 | | `not_found` |
| A page that is staged and not yet live (section 4.6) | 404 | | `not_found` |

An error never turns into a zero or an empty result.

The publish endpoint `POST /api/v1/dashboards/pages` returns the following statuses. Section 7 of the discovery contract gives the request and the rules.

| Situation | HTTP status | Body |
|---|---|---|
| Published | 200 | `{ id, route, entry_id, revision, ... }` |
| `base_revision` differs from the stored revision, or is not 0 for a page that does not exist | 409 | `error.code` `revision_conflict`, with `error.current_revision` |
| The page exists and the request has no `base_revision` | 400 | `error.code` `base_revision_required` |
| The same key with another request | 409 | `error.code` `idempotency_conflict` |
| The same request with the same key, still being applied, or the apply did not answer in 10 s | 202 | `{ state: "applying", idempotency_key }` |
| The two keys of the header and the body differ, or a key or `base_revision` is malformed | 400 | `error.code` `bad_request` |
| The same request with the same key, after it finished | the stored status | the stored answer, with `replayed: true` |

### 4.4 Slow results

The engine supports slow results. Tiles accept their status, including "computing", with a display preference (tile contract section 4.4); this section is the server side of that. The engine keeps a finished operation's result for 10 minutes, so that repeated reads with its token get it, and a running operation that takes longer than 15 minutes ends as `failed` with `timeout`.

A read never holds a request open until slow work finishes. A function that starts long work returns `{ computing = true, operation = <its own token>, retry_after_ms = <ms> }`. The engine then answers `computing` with its own token, which wraps the function's token and is bound to the viewer, the page, the point, the argument values and the page revision. The token and stream subscriptions use the page's publish counter (`revision` in `dash_pages`) as the revision (real-time contract section 5.1). Each publish increments the counter. The tile waits `retry_after_ms` and reads again with `operation`. The engine checks the binding and calls the function with the function's own token in `operation`. That call only looks at the running work and never starts new work. When the arguments change, the tile drops the token. An unknown or expired token gives `failed` with `expired`, and the tile starts one fresh read. When a last good result exists, a `computing` answer carries it with `stale: true`, with its own `computed_at` and meta, so old data never shows a new time. A last good result serves only a read of the same point with the same arguments. A `computing` answer and a read with `operation` neither use nor fill the kept results of the source contract (source contract section 6). When the source or the version function refuses the viewer, the tokens of the running and finished runs of that viewer, point and arguments end too (`expired`). The result of a run carries the version that was taken when the run started, unless its `$meta` names one. When that version is unknown, the result names none. It offers no subscription for change notices, because the read of a subscribe has no token and would start a new run: the tile polls the version instead.

A slow action works the same way, with no new endpoint. The first `POST` answers `computing` with a token. The tile waits `retry_after_ms` and sends the same `POST` again, with the same idempotency key and the same arguments. That call runs nothing new: it returns `computing` with the same token until the work ends, and then the stored result.

### 4.5 Refresh

A refresh is a read (section 4.1), so the read limit of section 4.3 applies and a refused refresh is `429 rate_limited`. What the tile sends depends on the tile's state (tile contract section 4.6):
- A refresh of an input that shows `computing` sends `operation` with the token it holds. The engine follows the running operation and starts no run. This holds for a function point, for a point with a `source` and a `mapper`, and for an open point, through the whole read path.
- A refresh of an input in any other state reads again with the current page parameters and no `operation`. The engine starts a new run.
- A running operation that takes longer than 15 minutes still ends as `failed` with `timeout`, whichever read follows it.

### 4.6 Staged pages

A page that an agent's multi-page build has stored but not yet made live is staged (discovery contract section 4). It is not the `pending` state: it has no registry entry, no route and no navigation entry, and the page service neither repairs nor shows it. Its props, its point reads, its actions and its live subscriptions answer `404 not_found`. A staged page becomes live in the one database transaction that commits the build.

## 5. Shapes and the table frame

The output shapes are those of specification section 6.1. These rules are checked after each read:

| Shape | Data | Rule |
|---|---|---|
| `scalar` | frame | A field of type `number` or `decimal`, and at most one row. No rows gives `empty`. |
| `series` | frame | A field of type `date`, `time` or `number` for x, and at least one `number` or `decimal` field. |
| `category` | frame | A `string` field, and at least one `number` or `decimal` field. |
| `table` | frame | At most 1,000 rows. |
| `options` | frame | A `value` field, and an optional `label` field. |
| `record` | object | A JSON object. |
| `schema` | any JSON | Valid against `output.schema`. |
| `none` | | No data and no read. |

The frame:

```json
{ "schema": "kickside.dashboard_frame",
  "fields": [ { "name": "day", "type": "date", "role": "dimension", "nullable": false } ],
  "rows": [ ["2026-11-19"] ] }
```

Field types and how their values travel:

| Type | JSON value | Rule |
|---|---|---|
| `number` | a JSON number | Not NaN or infinite. Only for values that JavaScript holds exactly: integers up to 2^53 and ordinary fractions. |
| `decimal` | a JSON string | Digits with an optional sign and decimal point, such as `"-12.50"`. Use it for money, exact decimals and integers above 2^53, so JavaScript keeps them exactly. |
| `date` | a JSON string | `YYYY-MM-DD`. |
| `time` | a JSON string | An RFC 3339 timestamp with its offset, such as `2026-11-19T12:00:00+01:00`. |
| `string` | a JSON string | |
| `boolean` | `true` or `false` | |

A value of the wrong JSON type is a `format_mismatch`: for example a `number` cell sent as a string. Version 0.0.1 checks the JSON types and the `decimal` pattern. Version 0.0.2 also checks the `date` and `time` formats.

Rows follow the field order. A value can be summed only when its field sets `additive: true`.

### 5.1 Empty cells

This contract defines how to send empty cells. Real data has gaps, such as a chat session with no last message, and a whole table must not fail because of one gap.

- **On the wire** an empty cell is JSON `null`, in a field with `nullable: true`. A `null` in a field with `nullable: false` is a `format_mismatch` that names the field.
- **In Lua** a list cannot hold `nil`: a hole breaks the list. So a point function, a source or a mapper marks an empty cell with the table `{ ["$null"] = true }`. The engine's Lua library `kickside.dashboards:frame` offers it as `frame.null`, but any module can write the table itself, so a mapper module needs no dependency on dashboards. The marker is plain data, so it survives a call between processes.
- **The marker exactly.** A cell is empty when it is a table with exactly one key, `$null`, whose value is `true`. Any other table in a cell is a `format_mismatch` that names the field.
- **Everywhere the engine sends data.** The engine writes each marker as JSON `null` in all data it sends that came from a source, a point or a mapper. This applies to frames, records and `schema` data in read results, in preview results and their `source_rows` (discovery contract section 3.1), and in stream messages (real-time contract section 5.3). It writes such lists itself, because the runtime's JSON encoder cannot write `null` inside a list.
- **Checks.** Wherever the engine checks a frame or other data against a JSON Schema (a mapper's input and output, a `schema` input, an open point's `rows_schema`), it treats the marker as JSON `null`.
- **In the tile** an empty cell shows as missing. A table shows a quiet dash, a line chart shows a gap and a single number shows "No value". If the field `region` has an empty name, the tile shows "No region" on an axis, in a legend and in the first column of a table. It is never shown as 0 or as an empty text.
- **Sums and counts.** A sum skips empty cells. A count of a column skips them too. A count of rows counts every row, empty cells or not. The example mappers follow the same rules (mapper contract section 6).

### 5.2 Naming a previous value

A point that offers a change figure returns the previous-period value in the same row or record as the current value. It names the field `previous`, or `<field>_previous` when the record holds several readings, such as `sessions` and `sessions_previous`. Use bare `previous` only when the record holds one reading, because a bare name cannot tell which reading it belongs to. A KPI tile maps that field as `fields.previous`. A second read for the previous period is not needed.

The design review reads the declared record output of a KPI tile: the output of the point, or the output that a page declares for an open point. It does not read `rows_schema`. A page-supplied mapper (a tile with `mapper`) needs a declared page output, and a tile with such a mapper and no output gets no hint. A point with its own mapper uses the output that the point declares. The previous field must be numeric (`number` or `decimal`). The value field is the mapped `fields.value`, or `value` when none is mapped.

For a KPI that leaves `fields.previous` unmapped, the review adds a soft finding `missing_previous` that names the exact field. It names `<value field>_previous` when the record holds it. It names a bare `previous` only when the record holds no other field named `<field>_previous`, of any type, and the value field is not `previous`. The `missing_previous` findings come last in the review. A lone KPI that the band measurement flags gets the same hint through its `lone_numbers` finding, and `missing_previous` does not repeat it.

## 6. Actions

An action changes data. It is a separate declaration, because a point must be safe to repeat and an action is not.

```yaml
- name: set_status
  kind: registry.entry
  meta:
    type: kickside.dashboards.action
    title: Set user status
    description: Sets one user's status to active or inactive.
    func: app.users:set_status
    args_schema:
      type: object
      additionalProperties: false
      required: [user_id, status]
      properties:
        user_id: { type: string }
        status: { enum: [active, inactive] }
    tile_args: [user_id, status]
    result_schema: { type: object }
    permission: { action: users.set_status, resource: app.users:users }
    confirm: true
    sensitive_fields: []
    refreshes: [users]
```

The request:

```
POST /api/v1/dashboards/pages/{page}/actions/{action}
{ "args": { "user_id": "u1", "status": "inactive" }, "idempotency_key": "<uuid>" }
```

The answer is `{ action, state, result?, error?, computed_at, replayed? }`. The state is `done`, `computing`, `unknown`, `failed` or `denied`. The rules of specification section 4.7 apply, as version 0.0.1 builds them:
- An action always runs as the viewer, and the viewer needs the declaration's `permission`.
- The browser may send the arguments listed in the declaration's `tile_args`, and the arguments that the page action binds to a page parameter, with the parameter's current value. The page action's fixed values always win. Any other key is refused.
- A retry with the same key and the same values returns the stored result and runs nothing (`replayed: true`). A retry with the same key and other values is refused with `idempotency_conflict`. A run with no recorded result gives `unknown`, and the engine does not run it again.
- The log keeps the viewer, page, action, result and the arguments without `sensitive_fields`.
- After `done`, the board re-reads the tiles that use the points in `refreshes`.

### 6.1 Facts for an action

An action can ask to learn which tile called it and which query is behind the tile. Its declaration then has `tile_context: true`. The member is a boolean. Any other value is `invalid_declaration`, with the field `tile_context`. The compiled page says `tile_context: true` for such an action, so the board sends `tile`. No other action gets the member, and its request stays as in section 6.

The request has two more members:

```
POST /api/v1/dashboards/pages/{page}/actions/{action}
{ "args": { ... }, "idempotency_key": "<uuid>", "tile": "edit", "params": { "row": "r1" } }
```

- `tile` is the key of a tile in the stored page, a control in the header included.
- `params` is the object of section 4.1.1, and the rules of section 4.1.1 apply to its values. It needs `tile`: a call with `params` and no `tile` gets `400 invalid_args`, with the field `tile` for an action with `tile_context: true` and with the field `params` for any other action. A member `tile` or `params` that is `null` counts as not sent when the other is missing too. The engine reads the text of the body, so a `null` inside `params` stays a value that the viewer chose. The limit of 8,192 bytes applies to the names and the values without JSON escapes, so a call takes all values that a read of the tile takes. The whole body has at most 16,384 bytes, as in every action request.
- `params` gives values to `context` only. An argument that the page action binds to a page parameter still comes in `args`, with the current value (section 6).
- An action with `tile_context: true` runs only for a call with `tile`. A call without it gets `400 invalid_args` with the field `tile`, and the function does not run. An action without the member works as in section 6. A caller may still send `tile` to it, and then the rules of this section apply.
- The engine reads the stored page, its revision and its tile versions in one query, so all three come from the same publication. It refuses a call with `400 invalid_args` and the field `tile` when the tile is not on the page, when the stored version of the tile is not installed, and when the tile maps none of its actions to the action of the address. The default actions of the claim count, with the stored major version of the tile. A page that has no stored version for the tile uses the highest installed major.
- The checks of section 6 for access, page, action, declaration and permission come first, so a viewer without the right learns nothing about the tiles of the page.

The function gets one more member, `context`:

```
context = { page_id, revision, tile_id,
            data = { <input> = { ref, args, no_rows } } }
```

- `data` has one entry for each input that the tile maps, defaults included. `ref` is the declaration id of the point, as the page stores it.
- `args` are the arguments of the point after the steps of sections 4.1 and 4.1.1: the values of the viewer, then the checks of the depth, of the `args_schema` and of the `query_schema`. A parameter that `params` does not name has its default. The engine reads no data from the source to build the context.
- The viewer chose the values, so `args` is input of the viewer. The context does not prove that the viewer may read the source or change a row. The action checks the rights for its own target.
- `no_rows` is always a boolean. When it is `true`, section 4.1.2 gives no rows, and `args` is absent: the action has no source and no target. An action must look at `no_rows` first.
- When one input cannot be resolved, or the page gives no data for an input that the tile must have, the call is refused with the code of section 4.1.1 (`invalid_args`, `undeclared` or `page_broken`) and the field `data.<input>`, and the function does not run. A source entry that cannot be looked up gives `500 internal`.
- A follow-up call of a slow action builds the context again and passes it too. It is equal to the first one, because the hash below holds it.
- A call without `tile` has no `context`.

The hash of a call with `tile` also holds the tile key, the value of each declared parameter after the defaults, and `context.data`. So the same key with another tile, with other values, or with a stored claim that gives the tile other inputs, gives `409 idempotency_conflict`, and nothing runs. The hash of a call with `tile` tells an empty list from an empty object. The hash of a call without `tile` is the one of version 0.0.11, which does not. The action log stores no context and has no new column.

## 7. Access and safety

- Only a function named by a `kickside.dashboards.point` or `kickside.dashboards.action` declaration can run. A page, a browser request or an agent cannot name any other function, and an agent cannot add a declaration.
- A mapper is a declared function too (mapper contract section 2), so this rule also covers mapping. A page can name a declared mapper, but it cannot carry mapping code.
- A function declared as a point cannot run as an action, and the reverse also holds.
- Every read and every action checks the viewer's current access to the page. A denied read never falls back to old data.
- Reads run as the viewer. The engine does not support shared pages where reads use the publisher's identity.
- The browser never sees a function id, a declaration id, a source error text or a credential.

## 8. For agents

To find data for a tile:
1. Read the points in the catalogue (discovery contract). Each has its `description`, `args_schema`, `output` and `example`.
2. A point fits a tile input when its `output.shape` is one of the input's shapes and its fields fill the tile's required slots (tile contract section 4.2).
3. When no point fits, look for a point with `mapping: open` whose rows hold the data, and map them for the page (mapper contract).
4. Never invent a point id. A page that names an unknown point is refused.

## 9. Conformance

- Every declared point's `example.data` passes its own `output` check, and `example.args` passes `args_schema`.
- Reads return the states and HTTP statuses of section 4.3. One fixture point exists for each row of that table.
- Valid values survive exactly: a fixture point returns `decimal` values (`"12345678901234567890"` and `"-0.10"`), timestamps with three different offsets, an empty result and empty cells in nullable fields of each type, and the tile receives each one unchanged. An empty cell shows as missing in each built-in tile, never as 0 or empty text.
- A `null` in a field with `nullable: false` gives `format_mismatch` that names the field.
- Empty cells survive every path. They survive in the first, a middle and the last column of a row and in a field of each type. They pass from a source through a call between processes, a mapper and the read. They survive in a record, in `schema` data, in a preview result, in its `source_rows`, and in a stream message. Each arrives as JSON `null`. A malformed marker (a table with another key, or with `$null` set to anything but `true`) gives `format_mismatch`. A text cell that contains `"$null"` or quotes stays plain text.
- Invalid values are refused: a `number` cell sent as a string, a `decimal` that is not a number, a `date` that is not `YYYY-MM-DD` and a scalar with two rows each give `format_mismatch` with the input and field.
- A request with a key that the page neither binds to a parameter nor fixes is refused with `invalid_args`. A request that sends a fixed key with another value reads with the page's value.
- An undeclared function id in a stored page gives `undeclared` and runs nothing.
- Tests cover the action rules of section 6.
- The slow point checks (section 4.5) cover both a point with a `source` and a `mapper` and an open point. A read answers `computing`. A read with the token follows one run and ends with the mapped rows. A read without the token starts a new run. The run ends with `timeout` after 15 minutes on the harness clock. A read with the token during a running operation starts no run.
- Staged pages (section 4.6): props, a point read, an action and a live subscription of a staged page answer `404`; the page service neither repairs nor shows it.
- For parameters in a stored query (sections 4.1.1 and 4.1.2), the engine refuses a changed field, a changed operator, an extra filter, an object as a value, an undeclared name or a duplicate name. It also refuses a marker in a place that the source does not declare or a request with both `args` and `params`. Each refused request gives `invalid_args` or `page_broken`, and the engine does not call the source. A missing, `null` and `""` value, with and without a default, gives the removal or the default of the rules above for each parameter type. `false` and `0` stay values. An empty value with `when_empty` gives the empty answer and calls no source, version function or mapper. A request of the old form gives the same bytes as before.
- Facts for an action (section 6.1): an action with `tile_context: true` called without `tile` gives `invalid_args` with the field `tile`, and `params` without `tile` gives `invalid_args`. A tile that is not on the page, a tile whose stored version is not installed, and a tile that maps none of its actions to the action each give `invalid_args` with the field `tile`. An input that cannot be resolved gives the field `data.<input>`. In each case the function did not run. A viewer without the permission gets the refusal of section 6 for each tile value. The function gets `page_id`, `revision`, `tile_id` and `data` with `ref`, `args` and `no_rows`, in the first run and in the follow-up of a slow action. The defaults of the stored major decide the mapping when two majors are installed. The same key with another tile, other values or a changed claim gives `idempotency_conflict`. The hash of a call without `tile` is the one of version 0.0.11, and the same call replays.
- Version 0.0.11, meta and data age: the conformance cases of source contract section 9 that concern a read, with a fixture point for each `data_as_of_basis` and a fixture source at its cap.

## 10. Changes in earlier versions

- `description` and `example` become required. In 0.0.1, `description` is optional, and only some points have it.
- `fields` moves from the top of the declaration into `output.fields`, and each field gains `nullable`.
- `live_topic` and `refresh_ms` move into `live` (real-time contract). The envelope carries `live` in place of `live_topic` and `refresh_ms`.
- New point forms: `source` with `mapper`, and `source` with `mapping: open` (mapper contract).
- New fields: `deadline_ms`, and the error codes `mapping_failed`, `timeout`, `rate_limited` and `expired`.
- The engine adds the per-tile check after each read (tile contract section 4.3).
- Empty cells: 0.0.1 refuses every empty cell, even in a nullable field. Version 0.0.2 sends them as JSON `null` (section 5.1), with the marker `{ ["$null"] = true }` in Lua.
- Slow results and slow actions (section 4.4) are new in version 0.0.2. 0.0.1 never answers `computing`.

### Version 0.0.3 changes

Version 0.0.3 changes this contract in these places.

- The publish endpoint answers `409 revision_conflict` (with `current_revision`), `400 base_revision_required`, `409 idempotency_conflict`, `400 bad_request` and `202 accepted`, and replays a stored answer for a repeated key (section 4.3; discovery contract section 7).
- A staged page answers `404` on every surface, and is not the `pending` state (section 4.6).
- Refresh: a refresh of a `computing` input sends the operation token, a refresh in any other state sends none, and this holds for points with a mapper and open points (section 4.5).
- The error code `invalid_options` for a record that breaks the artifact tile's rules (section 4.3).
- The pattern for a generic point: an open point with its own mapper (section 2). Text only.

### Parameters in a stored query

Added in the same version, with no change for a page that has no such member.
- The request has `params` (section 4.1) and a stored `query` may hold `{ "$param": ... }` markers in places that the source declares (sections 4.1.1 and 4.1.2).
- The source entry has `param_places` (source contract section 2.1).

### Facts for an action

Added in the same version, with no change for an action that has no `tile_context` and for a call that has neither `tile` nor `params`. A call with `params` and no `tile` is now refused. Before, the engine ignored `params`.
- An action declaration can have `tile_context: true`. The request of an action has `tile` and `params`, and the function gets `context` (section 6.1).

### Version 0.0.11 changes

There is no backward compatibility within 0.0.* versions.
- A `source` function and a `func` point may return the `$meta` envelope of the source contract (section 3). Before, the engine always sent `completeness: complete` and no warnings, and set `data_as_of` only for `live_read`.
- `data_as_of` is always present with data, and the new field `data_as_of_basis` says where it came from. "Data as of unknown" no longer appears for a tile with data.
- `warnings` is a list of `{ code, message }`.
- A last good result keeps its own `computed_at`.
- The example for a generic point no longer names a host's point.
