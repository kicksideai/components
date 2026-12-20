<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Release pipeline

**Beta.** Versions are published as `0.x.y-beta.N` prereleases while the pack's shape can still change.

`kickside/work-pack-cicd` adds the **Release pipeline** board pack to KickSide Work
(`kickside.work.pack.cicd:pack`, pack version 1.0.0). Boards created from it open
in **Kanban**, which provides the board, list and table views.

The `release` type carries **Title**, **Description**, **Assignee**, **Priority**,
**Due date**, **Labels**, **Release version** and **Artifact reference**, with
related-item and blocking links.

The `release` process pins each item to the schema generation it started on:

- **Planned → Review checkpoint** requires a release version. One other board
  member approves; the person who requested review cannot approve it. Rejection
  returns the release to planning.
- **Building** is an automated `build` stage with three attempts, a one-second
  backoff and **Build failed** after the last failed attempt.
- **Verifying** runs the **Functional check** and **Safety check** regions in
  parallel; the release is **Released** when both are confirmed.
- Failed or canceled builds can be planned again.

The shared views are **Release pipeline** (Board), **Planned releases** (Backlog),
**All releases** (list) and **Release details** (table); Kanban shows each as a
tab. Three optional starter releases are included.

## Running the build stage

The pack installs the build stage unbound: an item entering **Building** records
a pending attempt that a person or integration completes with Work's `report`
command (`passed`, `failed` or `canceled`). To run a Workflow instead, a board
administrator sets `run.flow_ref` on the **Building** state in Work Admin's
process builder to an exact published Flow version. Work's stage launcher then
starts that Flow on every attempt and records its outcome and outputs on the
attempt.

## Installation and access

Install the module next to `kickside/work` and `kickside/work-kanban`.
`user_security_scope` defaults to `kickside.security.groups:members`; the
`module_access` policy grants discovery of the exact pack entry only. Board
creation and pack installation keep Work's own administration checks.

Create a board from **Work Admin → New board** or through
`kickside.work:board.create` with `pack: kickside.work.pack.cicd:pack`, a fresh
`idempotency_key`, a title and optional `starter: true`. Existing boards install
or upgrade the pack through `pack_plan` and `pack_apply`.

## Build and test

```sh
make -C work-pack-cicd setup lint typecheck check test
make -C work-pack-cicd test-pg
```

The harness uses its own SQLite file; the PostgreSQL target expects an empty
`kickside_test_work_pack_cicd` database (`make postgres-up` starts one).
