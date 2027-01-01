<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Work Knowledge

**Beta.** Versions are published as `0.x.y-beta.N` prereleases while the module's shape can still change.

Work Knowledge adds semantic search and related items to KickSide Work boards
through the platform knowledge service. It requires `kickside/work`,
`kickside/knowledge` with an installed knowledge engine and a `class:embed`
model, `kickside/core`, `kickside/component`, `wippy/migration` and
`kickside/contract`. Bind `kickside.work.knowledge:target_db` to a SQL database
and `kickside.work.knowledge:api_router` to the authenticated API router. The
item panel uses `app:gateway` by default; set `kickside.work.knowledge:ui_server`
to serve it from another HTTP service.

Activate `kickside.work.knowledge:plugin` and adopt the
`kickside.work.knowledge:semantic` search resolver through Work's schema plan
and apply operations. The resolver reads the `title` and `description` fields,
so both must be readable by every board reader.

## Indexing

A state projection follows Work's plugin feed and writes one knowledge document
per item: its title and description, with the external id `work:<item id>` and
the item's update sequence as its version. Trashed, moved and purged items lose
their document. The plugin's attachment identity owns the board's knowledge
base. A feed reset or a new registration builds a replacement knowledge base
while the current one keeps serving, then swaps it in and removes the old one.

## Search

Use WorkFindItems or `board.query` with `{ "where": { "match": "search text" } }`
on a board that adopted the semantic resolver; Kanban's search uses the same
filter. The resolver reads up to 500 knowledge candidates in rank order and
checks them against Work under the caller in batches, at the request's read
stamp. It returns only items the caller can read, and `incomplete: true` when a
bound stops it before the candidates run out. Until the first build finishes,
search returns the retryable `knowledge_indexing` error.

## Related items

The **Related items** drawer panel (`kickside-work-knowledge-related`, props
`board` and `item`) lists up to ten items on the same board whose text is
closest to the open item. It reads
`GET /work/boards/{id}/items/{item}/related` under the authenticated router,
which reads the item through Work as the caller and verifies every related item
the same way as search.

Asking questions over board items is not included: it needs a knowledge-side
seam that answers over caller-supplied passages, which is under design.

## Teardown

Deactivation fences the attachment. The attachment's `deletable` binding
removes every knowledge base the attachment owns and then its state row; a
failed removal keeps the state so Component's next teardown attempt repeats it.

## Build and test

```sh
make -C work-knowledge setup lint test
make -C work-knowledge test-pg
```

The harness installs a deterministic knowledge engine in its test application.
The PostgreSQL target expects an empty `kickside_test_work_knowledge` database
(`make postgres-up` starts one).
