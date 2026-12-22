<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Work Calendar

Work Calendar adds a month view to Work boards. It reads and writes items through
Work and stores nothing of its own. It requires `kickside/work` 0.1.53 or newer.
The panel uses `app:gateway` by default. Set `kickside.work.calendar:ui_server` to
serve it from another HTTP service.

Activate `kickside.work.calendar:plugin` on a board. Its configuration names the
date fields:

- `due_field` is the field that places an item. Without it the calendar uses
  `due_date`.
- `start_field` is optional. An item with a start covers every day up to its due
  date.

Both are single `time` fields with an index (`index: key`). The Kanban pack
declares `due_date` this way from version 1.3.0.

The panel reads the weeks of the shown month, at most 1,000 items. A stored date is a day
or a UTC instant; the calendar shows the day it is stored with, in every time
zone. Moving an item writes its date fields with Work's `set` operation, so the
field permissions, the history and the automations of the board apply. An
instant keeps its time of day.

Agents and MCP clients set the same dates with Work's item tools. There is no
separate calendar tool.
