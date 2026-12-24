<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Send change notices

A change notice tells open tiles that data has changed. The tile then reads again at once, with no version ask. Without notices, a tile asks for the version on a timer.

## 1. Declare the notices

Add a declaration to the namespace of the source:

```yaml
- name: board_notices
  kind: registry.entry
  meta:
    type: kickside.dashboards.notices
    implements: kickside.dashboards:source
    reader: app.notes:board
```

A declaration counts only when it is in the same namespace as its reader. The change mode is `signal` only when every notice reader has a declaration. Otherwise it is `version`.

## 2. Send a notice after each change

```lua
events.send("kickside.dashboards.data", "changed", "/" .. reader, {
    reader = reader,    -- the id of the source entry
    target = target,    -- the target that changed
    version = tostring(version),
})
```

The core signals every tile that holds a subscription to that target.

## 3. Send it from a long-lived process

Do not call `events.send` from a request handler. `events.send` only queues the event, and the event can be lost when the handler returns and its context ends.

Instead:

1. Run a supervised `process.service` that waits for messages.
2. In the handler, look up the process by name and send it the notice with `process.send`.
3. Let the process call `events.send`.

## A lost notice

A tile that holds a subscription renews it every 30 seconds and reads again. A lost notice therefore shows at the next renewal.
