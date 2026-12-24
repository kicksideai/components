<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Ship a source

A source is a registry entry that tells the adapter how to read your data. This guide shows the entries that a data module adds to its own namespace.

## 1. Declare the source entry

```yaml
- name: board
  kind: registry.entry
  meta:
    type: kickside.dashboards.source
    implements: kickside.dashboards:source
    title: Notes board
    description: Notes of a board. List the boards, then read one.
    target_schema: { type: string, pattern: "^[a-z0-9_-]{1,40}$" }
    list: app.notes:list
    describe: app.notes:describe
    read: app.notes:read
    version: app.notes:version
    changes: { by: version }
    shared: false
    max_rows: 20
```

| Field | Meaning |
|-------|---------|
| `type` | Must be `kickside.dashboards.source`. The adapter finds sources by this type. |
| `implements` | Must be `kickside.dashboards:source`. An entry of another contract is ignored. |
| `target_schema` | A JSON Schema for the target, the thing to read, such as a board or a table. |
| `list` | Optional. The targets that a user may pick. |
| `describe` | The columns, the change mode and a sample of rows. |
| `read` | The rows. |
| `version` | Optional. A cheap version of the data. It lets a tile ask for a change on a timer. |
| `changes` | How the tile learns about a change. `{ by: version }` uses the version function. |
| `shared` | `true` when every user gets the same answer, so the core can keep one result for all. Use `false` when the answer depends on the user. |
| `max_rows` | The highest number of rows that one read gives. |

The full rules of each field are in the source contract of `kickside/dashboards`.

## 2. Write the functions

Write a `function.lua` for `list`, `describe`, `read` and `version`. The adapter calls each one as the signed-in user. Check the user's access inside the function and refuse a user who may not read the target.

Grant each function to the users who may call it. The adapter grants none of them.

A `list` function that reads from more than one reader can return `unavailable` next to `targets`: a list of `{ reader, error }`. `error` is `denied` when the user has no access to the reader. Every other value counts as `failed`. ListDataSources then sets `targets_error` to `partial` and names the readers that gave no targets. It shows a reader id only when it has the form `namespace:name` (letters, digits, `_`, `.` and `-`) and is at most 200 characters long. It counts every other reader and does not show its text.

A source never returns more rows than `limit`. When more rows exist, return the rows you have with `completeness = "partial"` and a warning with the code `row_cap`. See [read options](../reference/read-options.md).

## 3. Declare the change notices (optional)

If the module sends change notices, add a declaration to the same namespace as the source:

```yaml
- name: board_notices
  kind: registry.entry
  meta:
    type: kickside.dashboards.notices
    implements: kickside.dashboards:source
    reader: app.notes:board
```

A declaration counts only when it is in the same namespace as its reader. Without one, a tile asks for the version on a timer. See [send change notices](send-notices.md).

## 4. Check that the adapter finds the source

The adapter lists a source when its entry has the type and the contract above. Use the tool ListDataSources to see it. An entry of another type or another contract is ignored.

## Refuse a wrong query with a clear sentence

When a source takes a `query` and the query is wrong, return an error of kind `invalid` with `details.code = "invalid_query"`. Use one safe sentence as the message, for example which field does not exist. The sentence holds no data. An agent sees it through DescribeSource, and an author who builds a page sees it. A viewer never sees it. Every other error keeps a fixed text.
