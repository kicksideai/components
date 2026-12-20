<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Support queue

**Beta.** Versions are published as `0.x.y-beta.N` prereleases while the pack's shape can still change.

`kickside/work-pack-case` adds the **Support queue** board pack to KickSide Work
(`kickside.work.pack.case:pack`, pack version 1.0.0). Boards created from it open
in **Kanban**, which provides the board, list and table views.

The `request` type carries **Title**, **Description**, **Assignee**, **Priority**,
**Due date**, **Labels**, **Requester**, **Request channel** (Email, Portal,
Conversation) and **Resolution**, with related-item and blocking links.

The `support` process follows schema upgrades: **New → Responding → Waiting for
requester → Resolved**. A waiting request can resume the response. Resolving
requires a resolution; reopening returns to New and clears it. Responding has a
soft WIP limit of five.

The shared views are **Response board** (Board), **New requests** (Backlog),
**Open requests** (a list of unfinished requests) and **Request details** (a
table); Kanban shows each as a tab. Three optional starter requests show
intake, investigation and follow-up.

## Installation and access

Install the module next to `kickside/work` and `kickside/work-kanban`.
`user_security_scope` defaults to `kickside.security.groups:members`; the
`module_access` policy grants discovery of the exact pack entry only. Board
creation and pack installation keep Work's own administration checks.

Create a board from **Work Admin → New board** or through
`kickside.work:board.create` with `pack: kickside.work.pack.case:pack`, a fresh
`idempotency_key`, a title and optional `starter: true`. Existing boards install
or upgrade the pack through `pack_plan` and `pack_apply`.

## Build and test

```sh
make -C work-pack-case setup lint typecheck check test
make -C work-pack-case test-pg
```

The harness uses its own SQLite file; the PostgreSQL target expects an empty
`kickside_test_work_pack_case` database (`make postgres-up` starts one).
