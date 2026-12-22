<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Work Kanban

Open **Kanban** in the KickSide shell or follow a Work board link to
`/work-kanban/board/<board-id>[/<backlog|plugin view>]`.
Each active plugin's board panel adds a tab after Board and Backlog.
The switcher lists readable Work boards bound to `kickside.work.kanban:board_app`.
It searches the loaded pages and can load the next Work directory page.

Each shared list or table view of the board opens as its own tab after Board
and Backlog, titled by the view. It shows the view's columns in the Backlog
table, one row per issue, and pages like the Backlog.

Use **Filter** to narrow the Board, Backlog or a shared view. On the Board, drag by the
grip or focus it and press Space to pick up an issue. Use the arrow keys
to choose a position, Space to drop, and Escape to cancel. Enter opens
the move menu. If Work refuses the move, the card returns to its original
position and the Board shows the reason.

Open an issue at `/work-kanban/board/<board-id>/issue/<item-id>`. The side
panel keeps the current view available on wider screens and uses the full
width on smaller screens. Drag its edge or use the arrow keys on its resize
handle. Kanban remembers the width locally for your account. **Open full page**
expands the same issue at the same address. **Copy link** copies that address.
Use Back to return to the preceding issue or view.

An issue whose process has an automated state shows a **Runs** tab with each
stage attempt: its state, attempt number, outcome (Running, Retry scheduled,
Passed, Failed or Canceled), time and the named outputs the run recorded.

Open the status control to see named transitions. Select an editable value, or the
pencil beside a title or description, to change it. Choosing an option, Enter or leaving the field saves the change, and Escape discards
the draft. Work supplies the available transitions and field permissions.

The **New board** dialog uses Work's board creation capability, installs
`kickside.work.kanban:pack` version 1.2.0 and opens the created board.
The pack supplies the board app binding and creates an empty board. Work
generates a key prefix when the dialog leaves it blank.

Board administrators can bind an existing board through Work Admin's Board app
picker or Work's board update command. Review its shared views and schema before
using the Kanban screens.

## Build and test

Use Wippy 0.3.66a and the repository's Work harness dependencies.

```sh
make -C work-kanban setup build typecheck test-ui check lint test pack
make -C work-kanban test WIPPY_ARGS='--profile postgres --set vars.pg_port=5434 --set vars.pg_database=kickside_test_work_kanban'
```

The PostgreSQL profile expects an empty database. The build materializes
the ui-kit version locked in `ui/build-inputs/wippy.lock` and emits `static/index.js` and Wippy metadata. Packaging embeds
`kickside.work.kanban:ui_fs`. The runtime requires Work 0.1.74 or newer for
consumer extension discovery and the pack catalog's create capability.
The host supplies
`kickside.work.kanban:ui_server`. Member access uses
`kickside.work.kanban.security:user_security_scope` and defaults to
`kickside.security.groups:members`.

The `ui/src/app` page controller owns the directory, selected schema, URL, and
navigation. Its board-scoped content receives the selected board, schema, route,
Work client and issue navigation intents. The Board and Backlog presentations
and the drawer and create-issue panels plug into that context. Plugin board
panels render through Work's board panel slot protocol.

## Browser tests

On the browser test VM, run `make test-browser` against a seeded KickSide
shell. Set `KANBAN_BROWSER_PORT` to the forwarded shell port and
`KANBAN_BROWSER_HTTP_PORT` if direct API calls use a different port. Give the
runner the fixture JSON paths via `KANBAN_BROWSER_VISUAL` and
`KANBAN_BROWSER_FIXTURE`, and an existing output directory via
`KANBAN_BROWSER_EVIDENCE`. The browser worker uses
`KANBAN_BROWSER_PLAYWRIGHT` to load the VM's Playwright package and
`KANBAN_BROWSER_WS` to connect to Chromium. The seeded fixture provides
short-lived owner, writer and reader sessions through the browser test
environment.
