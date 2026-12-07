<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Work Templates

`kickside/work-templates` adds reusable item presets to KickSide Work and
requires Work 0.1.53 or newer. Bind `kickside.work.templates:target_db` to the
same SQLite or PostgreSQL database as `kickside.work:target_db` and
`kickside.work.templates:api_router` to Work's authenticated HTTP router.

In Work Admin, enable `kickside.work.templates:plugin` on a board. A board
administrator publishes a template version: an immutable preset in the pack
starter create shape. Any member who can write to the board creates one item
from an exact version. Archiving a version stops new use and keeps its existing
requests replayable.

- `GET /work/boards/{id}/templates` lists active versions and their statically readable defaults.
- `POST /work/boards/{id}/templates/publish` publishes an immutable version. Pass `template_id`, `title`, and a starter create `preset`. The request also accepts `description`, `override_fields`, and `key`.
- `POST /work/boards/{id}/templates/archive` archives the exact `template_id` and `version`.
- `POST /work/boards/{id}/templates/instantiate` creates one item from a version under an explicit Work idempotency key.
- The agent tools are `WorkListTemplates`, `WorkPublishTemplate`, `WorkArchiveTemplate`, and `WorkInstantiateTemplate`. Publish and archive require board ADMIN.

Assign `kickside.work.templates.security:publish` (Work Templates publishing)
to an administrator role with module access. Publish and archive also require
ADMIN on the board. Assign `kickside.work.templates.security:publishing_tools`
to administrators who need the publishing and archiving tools. Members keep
the list and instantiate tools through `kickside.work.templates.security:tool_access`.
A publish key replays the original version for the same
caller and board while Core Threads retains the publication event.

The HTTP endpoints report request-body read failures with their native error
kind and any supplied details.

A request records the Work command it issues. If a transient Work failure
leaves the command uncommitted, callers and Automation can retry it immediately
with the same key. A new claim wakes Core retention so it can schedule
expiry even when Work commits no write. The retention owner expires
uncommitted requests at the claim deadline, including released requests on
detached boards. On upgrade, an uncommitted request without a claim receives
a one-minute lease from the migration time. A committed command replays its
result while Work retains its receipt, including after plugin detach. After
the receipt is pruned, a replay is refused with
`template_replay_unavailable`. Templates
reads Work only through `kickside.work:client` and the plugin feed, and keeps
its own rows keyed by the exact Work attachment id. Disabling the plugin on a
board closes its catalog to new work; deleting the board removes it.
