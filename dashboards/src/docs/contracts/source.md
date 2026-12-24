<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Source contract `kickside.dashboards:source`

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

This contract combines point metadata (data age, partial results and warnings) with the version poll in one set of rules for any source. It covers the `query` read option (section 2), change notices (section 5.2) and kept results (section 6).

Mappers are in [mapper.md](mapper.md), the tile's REST side is in [data-point.md](data-point.md), and the ways a tile stays current are in [live.md](live.md).

## 1. What a source is

A source is a declared function that returns rows for a consumer. With the rows it says three things that a consumer needs and cannot find out by itself:
- how current the data is;
- whether the rows are all of the data, or only a part of it;
- how the consumer learns that the data changed.

A source names no consumer. Dashboards is the first consumer, as for mappers. This contract names no source system: a table store, a database, an HTTP endpoint and a spreadsheet import use the same fields.

A source can appear in two forms:
- **The source of a point.** A point declares `source` (data point contract section 2). The point fixes what the source reads.
- **A source entry.** A registry entry of type `kickside.dashboards.source` (section 2) reads many things, called targets, such as the tables of a store, the saved queries of a database tool or any public HTTPS address. A consumer finds source entries by their type, as it finds mappers, so it needs no dependency on the module that ships them. A generic point of an adapter module reads any source entry, and the page chooses the source and the target.

## 2. Source entries

```yaml
- name: saved_queries
  kind: registry.entry
  meta:
    type: kickside.dashboards.source
    implements: kickside.dashboards:source
    title: Saved database queries
    description: Rows of a saved SQL query. List the queries, then read one. Put grouping and sums in the SQL.
    target_schema: { type: string, pattern: "^[a-z0-9_.:-]{1,128}$" }
    list: app.sources:saved_queries_list
    describe: app.sources:saved_queries_describe
    read: app.sources:saved_queries_read
    version: app.sources:saved_queries_version   # optional
    changes: { by: refresh, min_refresh_ms: 60000 }
    max_rows: 1000
```

| Field | Required | Meaning |
|---|---|---|
| `implements` | yes | `kickside.dashboards:source`. |
| `title`, `description` | yes | For people and agents. The description says what a target is and how to read it well. |
| `target_schema` | yes | The JSON Schema describes a string or object target. A listed target matches the form that `read` takes. A source that uses other readers can list an object such as `{ reader, target }`. For user-supplied targets, a source takes an object such as `{ url, records }` for an HTTP address. |
| `query_schema` | no | JSON Schema of the read option `query`: the grouping, measures, filters and order that the source runs itself, so that a grouped result is exact. It is an object: a schema that is only `true` or `false` counts as none. A source without it takes no `query`. |
| `param_places` | no | The places in `query` where a viewer's page parameter may stand (section 2.1). A list of 1 to 16 texts. A source without it gives no place. |
| `list` | no | A function that returns the targets that the caller may read. A source without `list` has targets that only the user can name. |
| `describe` | yes | A function that returns the columns of one target, its change mode and a few sample rows. |
| `read` | yes | A function that returns the rows of one target (section 3). |
| `version` | no | A function that returns the version of one target (section 5). |
| `changes` | yes | The default change mode of the source's targets (section 5). |
| `max_rows` | yes | The most rows that one read returns. A consumer may ask for fewer. |
| `shared` | no | `true` when every caller who may read a target gets the same rows for it (section 6). Default `false`. |

Every function runs as the caller: the agent's user when an agent lists or describes, and the viewer when a tile reads. Each function makes its own access checks and refuses a caller who may not read the target with `errors.PERMISSION_DENIED`. A consumer never runs a source function under another identity.

The module that ships a source entry lets viewers call its source functions: it grants `funcs.call` on them through its own host grant, in Kickside through the user scope of the module. A viewer who may not call them gets a refusal.

The calls:

```lua
list({ query = "sales" })                  --> { targets = { { id, title, description? } } }
describe({ target = <target>,
           query = <query> })              --> { columns = { { name, type, nullable? } }, changes = { ... },
                                                 sample = <a read result of at most 20 rows> }
read({ target = <target>, limit = 1000,
       query = <query> })                  --> rows, or { ["$meta"] = meta, rows = rows }
version({ target = <target>,
          query = <query> })               --> a string of at most 512 characters, a finite number, or false
```

- `query` in `list` is an optional text filter. `list` returns at most 200 targets.
- `id` in `list` is the exact target value that `describe`, `read` and `version` take: a string or an object. A consumer passes it on unchanged. Where a consumer keeps a target in a key, such as the key of a kept result (section 6), it writes the target as canonical JSON, with the member names of each object in sorted order.
- Column types are the field types of the frame: `string`, `number`, `decimal`, `boolean`, `date` and `time` (data point contract section 5). The source turns its own types into these, so a mapper never sees a type of a source system.
- `limit` is at most `max_rows`. A source never returns more rows than `limit`.
- `query` is optional, and valid against `query_schema`. A source without `query_schema` refuses a read with `query` as `invalid_args`. A read option is not part of the target: two reads of one target with different options read the same data.
- `describe` and `version` take the `query` of the read that they stand for, under the same rules. The version covers what that read reads (section 5.1).

### 2.1 Places for page parameters

A page can put a viewer's value into a stored `query` (data point contract section 4.1). The source says where that is allowed. Each text of `param_places` is a path that starts with `query` and has these parts, joined by dots:
- member names of an object: lowercase letters, digits and `_`, starting with a letter. A name may end in `[]`, which means every item of a list;
- the name before the last one ends in `[]`, so the object around a value is always an item of a list;
- the last name does not end in `[]`.

Example: `query.filters[].value` and `query.measures[].filters[].value`. A path is at most 200 characters long, and a stored argument object with a value at this path has at most 8 tables inside each other. One text that is not of this form makes the whole list void: the entry then has no place, and a page that puts a value into its query is refused.

The engine puts a viewer's value only in a declared place, and only as a member of an item of a list. The rest of the `query` is the page author's. A viewer can change or clear the value. An empty value removes the list item around it. A viewer cannot add an item, and cannot change or remove an item without a parameter. A viewer cannot change a field name or an operator either, unless the source declares that member as a place. So declare places for values only, such as the `value` of a filter. Do not declare the member that names a field, an operator, a table or a sort direction: the engine does not know what a member means. Do not declare a place where `query_schema` also takes an object: the agent tools write `{ "filter": "<name>" }` for a parameter, so they would read a fixed object of that form as a parameter (discovery contract section 4.1). The engine checks the resolved `query` against `query_schema` on every read that has rows to ask for. So `query_schema` must allow the type of the value at that place. The engine never sends `null` because an empty value removes the item or gives no rows. The check sees an empty list as a list and an empty object as an object. So a source with `param_places` needs a `query_schema`. Without one, publication refuses a page that puts a value into its query, and every read of such a page is refused with `invalid_args`, also a read whose values give no rows.

## 3. The read result

A source returns rows: a list of objects, keyed by column name, with scalar values. An empty cell is the marker `{ ["$null"] = true }` (data point contract section 5.1). A `func` point returns its data in the point's output format.

A source or a `func` point may return an envelope in place of the bare value, to add meta:

```lua
-- a source
return { ["$meta"] = { data_as_of = "2026-12-08T09:30:00Z", completeness = "partial",
                       warnings = { { code = "row_cap", message = "Only the first 1,000 rows are shown" } },
                       version = "v41",
                       changes = { by = "version" } },
         rows = rows }

-- a func point
return { ["$meta"] = { data_as_of = "2026-12-08T09:30:00Z" }, data = frame }
```

- The consumer recognises the envelope only by its `$meta` key. Without it, the value is the rows or the data.
- The envelope holds `$meta` and `rows` (a source) or `data` (a `func` point), and no other key. An envelope with `$meta` and no `rows` or `data` is malformed.
- Every field of `$meta` is optional. Other keys in `$meta` are ignored.

| Field | Meaning |
|---|---|
| `data_as_of` | A time that the data itself or its upstream answer gives, as an RFC 3339 time: the last write to a table, or the `Last-Modified` time of an HTTP answer. Not the time of the read: the consumer adds that by itself (section 4). The consumer writes it in UTC with whole seconds. |
| `completeness` | `complete` or `partial`. Default `complete`. |
| `warnings` | At most 10 `{ code, message }`. `code` is snake_case (`^[a-z][a-z0-9_]*$`) of at most 64 characters. `message` is a text of 1 to 300 characters that any viewer of the data may see. |
| `version` | The version of exactly the rows of this result: a string of at most 512 characters or a finite number, the same kind of value that the version function returns (section 5). Never a version that is newer than these rows. A source that cannot tell leaves it out. |
| `changes` | The change mode of this target now, set by the source, when it differs from the default of the declaration (section 5). It may also carry `notices`, the notice keys that cover this read (section 5.2). |

A malformed envelope or meta fails the read with `source_error`. The reason goes to the server log only.

### 3.1 Partial results

A source that stops at a cap returns the rows it has, with `completeness: partial` and a warning, and not an error. Use the codes `row_cap` (more rows exist than `limit`) and, only for a source that groups through `query`, `group_cap` (more groups exist than the source can return). A top-N that the `query` asks for is complete. An error is for a read that gives no usable rows.

A partial result stays partial after a mapper: a sum over a partial input is a partial sum. The consumer keeps `completeness` and `warnings` of the source through the mapper. A mapper cannot change them. A mapper that declares `needs_all_rows: true` (mapper contract section 2) is refused on a partial input while an author builds a page.

A source whose rows are summed by a mapper is exact only when it returns all rows. So a source that can group and sum by itself, such as a database query, should do that, and return fewer rows than its cap.

## 4. How current the data is

The consumer always gives a time with data. It never shows "unknown" for a result that has data.

| Field of the result | Rule |
|---|---|
| `computed_at` | When the consumer got this data from the source. For a fresh read, the time of the read. For a stored result that a later answer carries (a last good result), the time when it was stored. |
| `data_as_of` | The first value that applies: the source's `$meta.data_as_of`; the read time, for a point that declares `live_read: true` (its source reads at call time); `computed_at`. |
| `data_as_of_basis` | Where `data_as_of` came from: `source` (a time that the data or its upstream answer gave), `live_read` (the point reads at call time) or `fetched` (the consumer's own read time). A page uses it to choose its label. |

So a source that knows the age of its data reports it, a source that reads live data says so once in its declaration, and every other source gets the time of the read with no work.

## 5. How a source changes

A source says how a consumer learns that its data changed. It picks one of four change modes:

| `changes.by` | What the source gives | What a tile does |
|---|---|---|
| `version` | A version function: cheap, read-only, run as the viewer, a new value when the data changes | It asks for the version every few seconds and reads again when the version changes (live contract section 12) |
| `refresh` | `min_refresh_ms`: the shortest interval at which the source may be read again | It reads again on an interval that is at least `min_refresh_ms` and at least the engine's minimum of 5,000 ms |
| `signal` | Change notices from the module that keeps the data (section 5.2). For the source of a point, the code that writes the data may instead call `live.signal` (live contract section 6). | It subscribes, and reads again when a notice or a signal comes (live contract section 5). The renewal of the subscription, a read every 30 seconds, catches a lost notice. |
| `none` | Nothing | It reads again only when the viewer refreshes it |

- The declaration gives the default (`changes` of a source entry, `live` of a point). A target can differ: `describe` and `$meta.changes` give the mode of one target. A source entry that serves a table store and a remote address can then poll one and refresh the other. The live contract (section 8) says how the mode of each read becomes the tile's settings.
- Prefer `signal` through change notices when the module that keeps the data sends them. A tile then asks nothing while the data stays the same, and shows a change about one second after it.
- Use `version` when the source keeps a version of its data and no notices come. It costs one small call for each viewer and poll interval, it tells nobody else about the change, and a visible page shows a change within a few seconds while its polls succeed. Two changes within one poll interval give one read. A source that gives notice keys also gives a version function, so the same source falls back to `version` when the module behind it sends no notices.
- Use `refresh` when a version would cost as much as a read, for example an arbitrary SQL query or a remote address. `min_refresh_ms` protects the source: the engine never sets a shorter interval (live contract section 8).
- A consumer never watches the own events of a data module, because it would then depend on that module's event names. Every data module that can tell when its data changes sends the same neutral change notice (section 5.2), and the consumer listens only to that.

### 5.1 The version

A version function gets `{ target, query? }` for a source entry (`query` as in section 2), or `{ point_id, args }` for the source of a point. It returns:
- a string of at most 512 characters, or a finite number. `1` and `"1"` are different versions;
- `false`: this target has no version now. The read of the same target then reports another mode in `$meta.changes`, and the tile reads once to learn it (live contract section 8). A target that will get a version later, such as the output of a job that has not run yet, returns a fixed value such as `"none"` until then, not `false`, so the tile keeps asking;
- anything else, or an error, is a failed call.

The version must change when the rows that this caller can read change. It may change more often: each extra change costs one read for each tile that shows the target. When the caller sees only some rows of a target, the version covers what the caller sees, or the whole target.

The version covers every target that the read reads. A `query` that joins tables has one version that covers the first table and every joined table. The version function checks the access of the caller to each of these targets, and refuses a caller who may not read one of them. So a reuse (section 6) never gives rows of a table that the viewer may not read.

A source that returns `$meta.version` with its rows gives the consumer an exact baseline: the version of the data that the tile shows. The consumer then uses it in place of the version that it took before the read (live contract section 12.3).

Typical versions: a data version that a store keeps for each table; a revision number of a record; the `ETag` of an HTTP answer; a hash of the content of the answer.

### 5.2 Change notices

A module that keeps data and knows when it changes announces each change with one neutral event, the change notice. Any data module can send it: a table store after a load or a record write, a workflow module when a run completes, a test fixture. The notice names no consumer, so the module that sends it needs no dependency on a consumer, and a consumer needs none on it.

The notice is sent after the change is stored and a read can see it:

```lua
events.send("kickside.dashboards.data", "changed", "/" .. reader, { reader = reader, target = target, version = version })
```

- `reader` is the id of the registry entry through which consumers read the target: a source entry of the module itself, or a reader that a source reads through, such as a binding of a host's reader contract.
- `target` is the target of that reader: a string of at most 512 characters. A notice key (below) holds the same string. A consumer ignores a notice whose target is not such a string. Such a key in `$meta.changes.notices` makes the meta malformed, and the read fails with `source_error`. A source whose listed targets are objects, such as `{ reader, target }`, gives the notice key of the reader that it reads through: `{ reader = <that reader>, target = <its string target> }`.
- `version` is optional: the new version of the target, as the version function would return it. A consumer never compares it with a version that a source gives (`$meta.version` or the version function). The two may come from different places and have different forms.
- The notice carries no rows, no user and no secret.
- Sending needs `events.send` on the system `kickside.dashboards.data`. The module grants it to the entry that calls `events.send` with a policy of that entry.
- The module sends one notice for each changed target of a committed change, and none for a change that is refused or rolled back. Sending is best effort: a failed send is logged, and the change still succeeds.
- `events.send` only queues the event, and the bus can lose it when the context of the sender ends. So code that runs in a request, such as an HTTP handler or a function that returns at once, does not call `events.send` itself. It hands the notice with `process.send` to a supervised long-lived process of the module, and that process calls `events.send`. On Wippy 0.3.70a, of the notices sent from HTTP handlers that return at once, 138 of 160 arrived in one test, and 641 to 793 of 800 in repeated runs of another. From a long-lived process, none were lost.

A module that sends notices declares it, with one registry entry for each reader:

```yaml
- name: change_notices
  kind: registry.entry
  meta:
    type: kickside.dashboards.notices
    implements: kickside.dashboards:source
    reader: app.store:readable      # the reader whose targets this module announces
```

`implements` is required. A declaration counts only when its entry is in the same namespace as its reader, so a module declares notices only for its own readers. A consumer finds these entries by type, as it finds source entries, in a function of its own that holds the right to find them, not as the viewer. A source cannot know by itself whether the module behind it sends notices. The declaration tells the consumer.

A source gives the notice keys that cover a read in `$meta.changes.notices`: a list of at most 16 `{ reader, target }`, for example one key for each table that a grouped query reads. The consumer uses `signal` for this read only when a declaration exists for the reader of every key and the mode of the read would otherwise be `version`. Otherwise it keeps that mode. A read in `refresh` mode keeps it also with notice keys, so `min_refresh_ms` holds. So a source works the same with a module that sends notices and with an older version of that module that does not.

The consumer:
- takes the keys from the read that it runs as the viewer, never from the browser, so a viewer holds only keys of data that the viewer could read. This holds for callers over HTTP. A caller that sends process messages to the live service is the known trust limit (live contract section 10, Known limits);
- limits the signals for one key: the first signal comes 250 ms after the first notice, and later signals come at most every 2 seconds (live contract section 5.4);
- sends the signal only to the subscriptions that hold the key, and the tile reads again as the viewer (live contract section 5.4).

Any module with `events.send` on `kickside.dashboards.data` can send a notice for any reader. A false notice costs one read, as the viewer, for each tile that holds the key, and it carries no data.

The event bus delivers a notice only to whoever listens at that moment. The renewal of each subscription, a read every 30 seconds, catches a lost notice. A notice that comes while a subscription reads is caught by the live service when it installs the keys (live contract section 5.4). With kept results (section 6), a renewal of unchanged data costs one version call and no source read.

Change notices work on one node. A host that serves one app from several nodes turns them off, and its tiles keep the version poll (live contract section 5.4).

## 6. Reuse of results

A consumer keeps results and gives one again in place of a new read and a new mapper run. The reuse key is made of these parts:
- the source and the target, or the point and its effective arguments;
- every option of the read, such as `limit` and `query`;
- the mapper id and its revision, its parameters, the output that the page expects, and the mapper context (such as the time zone);
- the registry version, so that a change of a mapper after an install is a miss;
- the version of the data, taken as the viewer before the reuse by the version function;
- the viewer, unless the data is shared.

The data is shared in these cases only:
- A source entry declares `shared: true`: every caller who may read a target gets the same rows for the same target. A source with row rules for each viewer does not declare it.
- A point that reads source entries names the argument that holds the source entry id in `meta.source_arg`. The consumer reads `shared` from that entry through its private lookup, the same private function that finds `kickside.dashboards.notices` (section 5.2). A caller cannot change it.
- A point with its own version function (`live.version`) may declare `meta.shared: true`, with the same meaning.

In every other case the reuse key holds the viewer.

Every reuse needs the viewer's current right: the consumer calls the version function as the viewer first, so a viewer who may not read the target gets the refusal, not the kept rows. A source with no version function gives no reuse before a read. A result with no version is never reused.

The store of kept results works like this:
- The store key is the reuse key without the version. Its value holds the version and the result. The version is `$meta.version` of the read when the source gives one, and otherwise the version of the version call.
- A reuse needs an equal version. A newer read replaces the value. So a kept result never outlives its version. A source with no version function can still give `$meta.version` with its rows (an `ETag` or a hash of the content, for example). When it equals the version of the kept value, the consumer may skip the mapper run and give the kept mapped result.
- On a reuse, a time with the basis `fetched` is the time of the version call. A time that the source gave stays.
- A full store means no reuse and no claim. It never makes a read fail.
- A result of more than 1 MB is not kept.
- A `computing` answer and a read with `operation` neither use nor fill kept results (data point contract section 4.4).
- The consumer also drops kept results after a fixed time, so that the store holds only results that viewers still ask for.

When several reads miss the same version of one store key at the same time, one of them reads the source and runs the mapper. The others wait for its result.
- The claim key is the reuse key with the version. A read writes it only if it is absent, with a time limit equal to its deadline. The read that writes it is the leader.
- A read waits only after its own version call as the viewer gave the version of that key. A source with no version function gets no shared read and no reuse before a read.
- A waiting read waits at most 2 seconds or half of its deadline, whichever is shorter. Then it reads by itself.
- A leader that keeps nothing (after a failure, a refusal, a time-out or a `computing` answer) removes its own claim, and only its own claim.

For shared data with a version function, the cost of a change no longer grows with the number of viewers: each viewer makes one version call, and the source and the mapper run once.

## 7. Safety

- A source only reads. A read must be safe to repeat.
- When a source refuses the viewer, the consumer stops giving that viewer any kept or last good result of that source and target, also in a `computing` answer. The tile drops the data and shows the denied state.
- A source returns only fields that the caller may see. This is a code review rule for the source.
- A source that fetches a remote address checks it at each request, also at each read of a stored page, because a stored page keeps the address and every viewer's read fetches it again. It allows HTTPS only and no user information in the address. The refusal of loopback, private, link-local, shared and multicast addresses must hold at connection time, after the name is resolved and after each redirect: a check of the host text alone does not hold, and the runtime follows redirects. So the fetch runs in a function whose own security policy denies private addresses, and a test proves the denial for that function. The source limits the size before it decodes the body, and its time limit is below the consumer's deadline.
- A source never puts a key, a token or a password into rows, meta, warnings or logs.
- A source that refuses a wrong query returns an error of the kind INVALID with `details.code = "invalid_query"` and one sentence as its message, such as "The field amount2 does not exist. Fields: date, amount, category." The agent that builds a page sees that sentence (data point contract section 3). The text is data: it holds no key, no address of an internal system and no row. A viewer never sees it.
- A change notice carries no rows and no user. A viewer gets a signal only for keys that a read as that viewer gave. After the viewer loses the right, the helper ends the subscription at the first refused read, and the engine at the next renewal at the latest. Until then the viewer can learn when the data changed, never what changed.

## 8. For agents

1. Find the source entries (type `kickside.dashboards.source`), and the targets the user may read with `list`.
2. For a target that the user names, such as a pasted address, build the target from `target_schema`.
3. Read `describe`: the columns, the change mode and sample rows. Choose a mapper and its parameters from the columns.
4. Prefer a target that groups and sums at the source when the data is large, and tell the user when a preview is `partial`.
5. Say how the tile stays current: "updates about a second after a change" for `signal`, "updates a few seconds after a change" for `version`, "every N minutes" for `refresh`, "when you refresh it" for `none`.

## 9. Conformance

- A source that refuses a wrong query uses the kind INVALID and the code `invalid_query`. A source that fails in another way uses another code or another kind, and its text stays in the log.
- A source and a `func` point that return the envelope give a result whose `data_as_of`, `completeness` and `warnings` come from it. The envelope never reaches a mapper or a viewer. A malformed envelope or meta gives `source_error`, and its reason stays in the log.
- A result with data always has `computed_at`, `data_as_of` and `data_as_of_basis`. A source with no `$meta.data_as_of` gives `fetched`; a point with `live_read: true` gives `live_read`; a source with the time gives `source`.
- A stored result that a later answer carries keeps its own `computed_at` and its meta.
- A source at its cap gives `partial` with a `row_cap` warning, and the mapped result of that source is `partial` with the same warning.
- For each change mode, a fixture target shows the tile's behaviour: `version` reads again after a new version, `refresh` never reads faster than `min_refresh_ms`, `signal` reads again after a change notice or `live.signal`, `none` reads again only on a refresh.
- A version function that returns `false` makes the tile read once, and the mode of that read applies, for example `refresh`.
- A target with no data yet returns a fixed version, and the tile keeps asking. The first data gives a new version and one read.
- A source with `param_places` and `query_schema` refuses a `query` that has a value of another type than the schema allows at a place, as `invalid_args`, and never reads for it.
- A source with `query_schema` gives the same rows for a grouped `query` as a direct grouped query of the same data, and `group_cap` past its cap. A source without it refuses `query`.
- Two viewers with different rights read one target of a source without `shared: true`. Neither gets a result that was kept for the other. The same holds through a generic point of an adapter module: a fixture source with `shared: false` and a version function, read by two viewers through a point that names it in `meta.source_arg`.
- A point with `meta.source_arg` takes `shared` from the named entry. A point with neither `source_arg` nor `meta.shared` holds the viewer in its reuse key.
- A `query` that joins two targets: a change of only the second target changes the version, and a viewer who may not read the second target gets the refusal from the version call and from the read.
- A viewer who loses the right to a target of a `shared: true` source gets the refusal at the next read or version call, and never a kept result.
- Ten reads of one key at the same time, with one version, run the source and the mapper once.
- A newer version replaces the kept value of its store key, and a read with another version than the kept one is a miss. A change of the registry version is a miss.
- A leader that gets a failure, a refusal, a time-out or a `computing` answer removes only its own claim. A waiting read then reads by itself, after at most 2 seconds or half of its deadline.
- A full store gives no reuse and no claim, and no read fails. A result of more than 1 MB is not kept. A `computing` answer and a read with `operation` neither use nor fill the store.
- A reuse of a result with the basis `fetched` gives the time of the version call.
- A fixture module declares `kickside.dashboards.notices` for its reader and sends a notice after a change. A read whose keys all have a declaration gets `signal`, and the tile reads again about one second after the notice, with no version ask. A notice for another key starts no read. Ten notices for one key within 250 ms give one read.
- The same fixture source with no `kickside.dashboards.notices` declaration gets `version`, and the tile shows the change at the next poll.
- A lost notice: the renewal read shows the change within 30 seconds.
- A read whose keys include one reader with no declaration gets the other mode of the read.
- A declaration in another namespace than its reader is ignored.
- A read in `refresh` mode with notice keys stays in `refresh` mode.
- A source with no version function: two reads of one key at the same time both read the source.
- A remote fetch to `127.0.0.1`, `10.0.0.1`, `169.254.169.254`, a name that resolves to a private address and a redirect to a private address are refused at describe and at read.
