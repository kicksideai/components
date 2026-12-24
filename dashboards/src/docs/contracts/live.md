<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Real-time contract `kickside.dashboards:live`

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

The module must support live streams.

This contract defines how a tile stays current without the viewer reloading the page, and how a backend sends updates. It builds on specification section 7.4, on the relay facts below, and on version 0.0.1, which has live signals only (`demo.user_status`, topic `dash.users.changed`).

## 1. Three ways to stay current

| Way | What travels | Who checks access | Use it for |
|---|---|---|---|
| Timed refresh | Nothing. The tile reads the point again every `refresh_ms`. | Every read | Slow status values |
| Live signal | A message with no data: "this point changed". The tile reads the point again. | Every read | Most live data |
| Stream | The data itself, pushed into the tile. | A real read when the tile subscribes, and again every 30 seconds | Fast values, such as a CPU value or a queue length |

A point declares which ways it supports. A tile that uses the tile helper supports timed refresh, live signals and the version poll with no work. A tile that takes a stream says so in its claim (tile contract section 7).

The way follows from how the point's source changes. The source contract (section 5) gives each source one change mode, and the engine turns it into the `live` settings of each read (section 8):

| Change mode of the source | Way the tile stays current |
|---|---|
| `version` | The version poll (section 12) |
| `refresh` | Timed refresh, never faster than the source's `min_refresh_ms` |
| `signal` | A live signal (sections 4 and 5) |
| `none` | Only the viewer's refresh |

A stream is not a change mode: it carries the data, and a point declares it on its own (section 5).

The module supports the following features.
- timed refresh;
- signals to everyone and signals to subscribed viewers;
- `replace` streams on points whose declaration has `func`.

With the version poll, a tile reads a point again when the point's version function returns a new value (section 12).

The module does not support the following features.
- `append` streams, which need a row key and a rule for removing duplicate rows;
- streams on points with a mapper;
- sending through a real-time service other than `wippy/relay`, such as a real-time service of the host app;
- shared pages.

## 2. Platform facts

These facts come from the Wippy documentation, the installed relay sources and the 0.0.1 code:
- `wippy/relay` runs a hub process per connected user, named `user.<id>`, and a central hub, `wippy.central`. A backend sends with `process.send(hub, topic, payload)`. A message to `user.<id>` reaches that user's browser sessions. A message to `wippy.central` reaches every connected user.
- The browser receives `{ topic, data }`, where `data` is the backend payload. A frontend subscribes with `on(topic, handler)` from `@wippy-fe/proxy`, which returns the unsubscribe function.
- `on()` makes no access check. Only the choice of hub decides who receives a message.

So data must only be sent to the hubs of users who may see it. Even a message without data can tell something: its topic and its timing. A topic like `dash:orders:north:changed` tells every user that the store "north" exists and when its orders change.

## 3. Declaration on the point

```yaml
meta:
  type: kickside.dashboards.point
  # ...
  live:
    refresh_ms: 30000
    signal:
      audience: all            # all or viewers
      topic: "dash:orders:{region}:changed"
      public_args: [region]
    version: "app.orders:version"   # optional: the version poll (section 12)
    stream:
      audience: viewer         # page or viewer
      mode: replace
      max_rate_hz: 5
```

| Field | Meaning |
|---|---|
| `refresh_ms` | Read again on this interval while the page is visible. The engine raises any value below 5,000 to 5,000, and any value below the source's `min_refresh_ms` to that value (source contract section 5). |
| `signal.audience` | `all`: the signal goes to every connected user on a fixed topic. `viewers`: the signal goes only to the viewers who have the point open (section 5). Default `viewers`. |
| `signal.topic` | For `audience: all` only. The topic, which may hold `{name}` placeholders for arguments. |
| `signal.public_args` | For `audience: all` only. The arguments whose values may appear in a topic that every user receives. Every placeholder must be listed here. |
| `version` | The registry id names a function that returns the version of the point's data. The function returns a string of at most 512 characters, a number, or `false` for "no version for these arguments". The tile asks for it on an interval and reads the point again when it changes (section 12). It needs no `signal` and no `stream`. It may be declared next to either. A page that reads the point is refused at publish when `version` names no entry or an entry that is not a function. |
| `stream.audience` | `page`: the pushed data depends only on the arguments, and every viewer of the page may see it. `viewer`: the data is for one viewer, and each push names that viewer. Default `viewer`. |
| `stream.mode` | `replace`: each message is a whole new result. The module supports only `replace`. |
| `stream.max_rate_hz` | The most messages per second for one stream. The backend helper refuses more. |

The module author decides `audience: all` and `audience: page`. Both are review rules, like "a point only reads": the engine cannot check that the values are safe for everyone, so the declaration says so, and code review checks it.

## 4. Signals to everyone

For `signal.audience: all`, the engine fills in the topic from the read's arguments and returns it in the envelope. The tile subscribes to that exact topic, and the backend sends it with `live.signal` (section 6), which fills in the same template.

- Topics are separated by `:`, and every topic starts with `dash:`.
- A placeholder must name an argument in `public_args`. Its value must be a string of 1 to 64 characters from `A-Z`, `a-z`, `0-9`, `_`, `-` and `.`. Any other value is refused: the read still works, but the envelope has no signal topic for it, and the tile falls back to timed refresh if the point has one.
- The message goes to `wippy.central`. Its payload is `{ "v": 1, "kind": "signal" }`.

This is the cheap path for data that is not secret, such as "the list of regions changed". It needs no subscription and works for any number of viewers.

## 5. Subscriptions: signals to viewers, and streams

Signals with `audience: viewers`, change notices (section 5.4) and all streams go only to viewers who have the point open and may see it. The engine keeps a subscription for each tile that shows such a point, or whose last read is in `signal` mode with notice keys.

### 5.1 Subscribe, renew, end

1. **Subscribe.** The tile helper chooses a random topic `dash:sub:<uuid>` and starts listening on it with `on()`. Only then does it ask for a subscription instead of its plain first read. No message can arrive before it listens.
   ```
   POST /api/v1/dashboards/pages/{page}/points/{point}/subscriptions
   { "args": { "host": "web-1" }, "topic": "dash:sub:6f1c...", "alive": true }
   ```
   With `alive: true`, also in a renewal, the engine sends one `alive` message (section 5.3) on the topic when the request succeeds.
   The engine refuses a topic of another form (400) or one already in use (409). A chosen topic gives nobody else access, because the engine sends on it only to this viewer's own hub. A tile whose page sets `"live": { "stream": false }` subscribes with `?stream=0` and gets signals only.
   The engine first registers the subscription as pending. A pending subscription gets no messages, but the engine holds the messages that arrive for it. Then the engine does a real read as the viewer, with every check of a normal read, including the access checks inside the point's function. When the read is `denied` or `failed`, the engine drops the subscription and its held messages, and returns the read's result without a subscription. When the read succeeds, the subscription becomes active, and the engine answers with the read's result envelope plus `{ "subscription": "<id>", "topic": "<the chosen topic>", "renew_ms": 30000, "seq": S }`, where `S` is defined in section 5.2. Then it sends the held messages.
2. **Listen.** The tile already listens on its topic (step 1). The topic is unique to this subscription, and the engine sends on it only to this viewer's own hub `user.<id>`. Messages that arrive before the subscribe answer are kept and checked by the sequence rules after it.
3. **Renew.** Every `renew_ms`, the tile sends `PUT .../subscriptions/{id}`. A renewal is also a real read as the viewer, and it returns a fresh result envelope and the current `seq`. A renewal that is `denied` or `failed` ends the subscription. On `denied`, the tile drops its data and shows the denied state. On `failed`, the tile shows the error as its state display preference says (tile contract section 4.4): with `keep` the last data stays with an error mark, and with `replace` an error panel replaces it. The tile helper then subscribes again with the usual waits between attempts. A renewal that the engine could not check in time gets `503` with the code `live_unavailable` (section 5.1.1). It reads and sends nothing, the subscription lives until its deadline, and the tile renews again soon.
   The first renewal after a subscribe, a reconnect or a failed renewal comes after a random 50 to 100 percent of `renew_ms`. Without this, all tiles of a page subscribe in the same second after a restart of the engine, and then also renew in the same second.
4. **End.** The tile sends `DELETE .../subscriptions/{id}` when it disconnects or its arguments change.

A page that puts a parameter inside a stored query (data point contract section 4.1.1) subscribes with the text of `params` in the address of the request, not in the body: `POST .../subscriptions?params=<percent-encoded JSON object>`, and `?stream=0&params=...` when the page asks for signals only. The same text goes in the address of the renewal and of the end. The `live.subscribe.url` of the read answer already holds it, so a tile never builds it. The engine reads the text again with the parameters of the page at each step, and the values must give the same arguments, after the defaults of the page. A renewal or an end whose values give other arguments gets `404 not_found`, like any other argument set. The registration binds the subscription to the arguments that these values give, so two viewers with different values get their own signals, and a signal sent for one set of arguments reaches only the subscriptions that resolved to it. Values that give no rows (data point contract section 4.1.2) subscribe under one fixed key. Such a subscription receives no signal for arguments, and a renewal with other values that also give no rows is accepted. A renewal with values that give rows gets `404`, and the tile subscribes again.

The engine ends a subscription by itself when:
- it is not renewed within twice `renew_ms`. The engine checks this on its own timer, without waiting for any request;
- the page is unpublished, deleted or published again. A new page revision ends all subscriptions of the page, and the tiles subscribe again after they reload their props.

A subscription is bound to the viewer, the page revision, the point and the argument values. The page revision is the page's publish counter (`revision` in `dash_pages`). Each publish increments it. A request with a subscription id that belongs to another viewer, page, point or argument set gets `404 not_found`, the same answer as for an unknown id.

So a viewer who loses access to the page, or to the data inside the function, stops receiving data at the next renewal. A tile that renews stops receiving data within 30 seconds. The limit is 60 seconds in every case because a client that stops renewing loses its subscription after twice `renew_ms`. It stops at once when the page changes.

When a renewal gets `404`, for example after the engine process restarted and lost its subscriptions, the helper drops the subscription, its sequence position and any held messages, and subscribes again, waiting 1, 2, 4 and then at most 30 seconds between failed attempts.

The helper keeps the subscription apart from the state of the data:
- A registration that the server refuses without a read (the limit of subscriptions, or another answer with no result envelope) is no data error. A tile that shows good data keeps its state, and its version poll, refresh timer or signal topic goes on. A tile with no good data on screen, or with nothing else that keeps it current, reads once with a plain read after each refused registration.
- A reconnect of the WebSocket does not end the wait before the next registration. It starts a renewal at once when the tile has a subscription.
- A renewal answer that ends the subscription ends it also when a newer read is already shown. Only its data is ignored. The helper then subscribes again.

A refusal ends subscriptions in one of two ways:
- A page refusal (the access binding of the page refuses `view`) ends every subscription of the viewer on that page.
- A source refusal (a read with the state `denied`, or a version function that refuses) ends only the subscription of that read. The other subscriptions of the viewer on the page go on.

### 5.1.1 The proof of the viewer

A process message carries no identity of its sender (the runtime gives the receiver only the sender's process id). So the subscription service does not trust a user id in a request. Each request that acts for a viewer carries the viewer's **bearer token**, the one that the router authenticated. The endpoints read it from the same places as the router's `token_auth` middleware: the header `Authorization: Bearer <token>`, the query value `x-auth-token`, and the cookie `x-auth-token`. When the router options rename them (`token_auth.header.name`, `token_auth.header.prefix`, `token_auth.query.param`, `token_auth.cookie.name`), the endpoints use the renamed values, if the viewer's scope may read the router entry. Without that right they use the defaults. The endpoints pass the token on. The service:

1. validates the token against the token store of the router that serves the subscription endpoints (option `token_store`, or `token_auth.store`). The service reads the router entry again on each request. A host may name another store in `meta.token_store` of the entry `kickside.dashboards:live_service`;
2. takes the viewer from the token's actor. A `user` that the request names must be the same actor, or the request is refused. No other value of the request names the viewer. For a request about an existing subscription, the subscription must belong to that actor. A subscription of another viewer answers exactly as an unknown id (`not_found`), before any check of the page, so the answer does not show that the subscription exists;
3. for `register`, `activate`, `begin_renew` and a successful `finish_renew`, runs `access.can("view", page)` as the actor and scope of the token (the function `kickside.dashboards:live_view_check`). For `activate` and `finish_renew` the page is the one of the stored subscription. A refusal answers `denied`, with no revision, topic or sequence number. This check follows the ownership check, so only the owner of a subscription can get `denied` for it;
4. for `abort`, `end_subscription` and `revoke`, needs the proof of the same viewer, and no right to view.

The checks of steps 1 to 3 run in the function `kickside.dashboards:live_proof_check`, with a deadline of 2 seconds. The service is one process, so it runs the checks beside its loop. A slow or stalled token store or access binding delays only the requests that it checks, and never a change notice, a signal or a push:

- At most 8 checks run at the same time. The requests behind them wait in the order of their arrival.
- A request for a subscription waits until the earlier requests for the same subscription are answered, so their order stays.
- Requests that ask the same (the same token, named user, owner, page and kind of right) while a check is open share its answer. No answer is kept after that. After a `revoke` arrives, no later request shares a check that is already open.
- When the check has ended, the service reads the subscription again. It must still exist, belong to the proven viewer and be on the checked page. The operation then checks its state, page revision and deadline.

A check that runs out of time or fails proves nothing, so the operation does not run. It is also no refusal: the request gets the temporary error `unavailable`. So does a request that waited 2 seconds without a check, and a request that finds 1000 others waiting. A caller therefore gets its answer within the 5 seconds that it waits, and no operation runs after its caller gave up. A check that runs out of time is logged once until a check completes. For `unavailable`:

- a renewal answers `503 live_unavailable`, and the subscription lives;
- a subscribe answers the result of a plain read without a subscription, and the tile subscribes again;
- an end answers `503 live_unavailable`, and the subscription ends at its deadline.

The endpoints send `activate`, `abort`, `finish_renew`, `end_subscription` and `revoke` a second time after `unavailable`, so one slow check does not cost a subscription. When `activate` gets `unavailable` twice, the endpoint sends one `abort` for the pending subscription.

A `register` is refused with `too_many` before the check when the user that the request names already has the maximum number of subscriptions. That claim can only refuse. It never allows a request.

A request with no token, a token that the store does not know, has expired or was revoked, or a token of another actor than the one named, answers `unauthorized`. The endpoints then answer as for a plain read. A viewer's token is the proof, so a caller that runs as a viewer and may send to the service still cannot register, activate or renew a subscription for another viewer, or for a page that its own actor may not view. It also cannot end or extend the subscription of another viewer.

The service needs three rights of its own: to open the token store and validate tokens, to call the proof check and the view check functions, and to run a function with the security context of a token (`funcs.security`). The module grants them to the service actor (`live_proof_policy`, `live_view_check_policy`, `live_view_security_policy`). Viewer code needs no new right.

### 5.2 Order of messages

Each stream has a sequence number that starts at 1 and goes up by one with each push. For `audience: page` a stream is one point with one set of arguments. For `audience: viewer` it is also one viewer.

For a subscribe or renewal read, `S` is the `seq` of the last message that the engine sent to this subscription before the read started, or 0 when there was none. The engine notes `S` and only then starts the read. The read therefore began after message `S` was sent, so its data is at least as new as message `S`.

The tile helper applies data in sequence order. It keeps `last`, the sequence position of the data it shows:
- A read result labelled `S` is applied when `S` is equal to or higher than `last`, and `last` becomes `S`. When `S` is lower than `last`, a newer message is already shown, so the result counts as a renewal but its data is ignored.
- A pushed message with data (a stream message or a stream error) is applied when its `seq` is higher than `last`, and `last` becomes its `seq`. An older or repeated message is ignored.
- A signal brings no data, so it does not change `last`. The helper keeps the `seq` of the last signal apart, and ignores an older or repeated signal. The plain read that a signal starts is labelled with the highest `seq` that the tile received before the read started. A result of a read that ran while more signals arrived is therefore shown, and one more read follows it.
- A message that arrives before the subscribe result is kept, and checked by the same rule after the result is applied.
- At most one subscribe or renewal read runs at a time for a subscription. A renewal that is due while one is running, for example after a reconnect, waits and runs once after it.
- The helper also numbers its reads, as specification section 8.2 requires for all reads. A read result whose number is lower than that of a read result already applied is ignored, even when its `S` equals `last`.

One case remains: a message computed before a read but sent after it started gets a higher `seq` than the read, so it replaces the read's newer data until the next message. With `replace`, the next message or renewal corrects this. For the same reason, a lost message needs no catch-up. After the WebSocket reconnects, the helper renews at once.

### 5.3 Messages

A signal to viewers:

```json
{ "v": 1, "kind": "signal", "seq": 7 }
```

A stream message:

```json
{ "v": 1, "kind": "stream", "seq": 42, "mode": "replace",
  "sent_at": "2026-11-19T12:00:01Z",
  "data_json": "{\"schema\":\"kickside.dashboard_frame\",\"fields\":[],\"rows\":[]}" }
```

With `replace`, `data_json` is a whole result in the point's output format, as JSON text. It travels as text because the relay encodes Lua tables itself and would lose empty cells; the engine writes the text with its own frame writer, so empty cells arrive as JSON `null` (data point contract section 5.1), and the tile helper parses it.

A stream error, sent instead of a stream message to a subscription whose tiles reject the data:

```json
{ "v": 1, "kind": "stream_error", "seq": 43,
  "error": { "code": "format_mismatch", "input": "main", "field": "value" } }
```

It takes a sequence position like a stream message.

An alive message, sent once for each subscribe and each renewal that asks for it:

```json
{ "v": 1, "kind": "alive" }
```

It has no `seq`, because it is no change. It shows that the WebSocket of this tile delivers. A subscribe answer travels over HTTP, so it does not show that. A viewer with no connected WebSocket gets no alive message. Every other message on the topic shows the same.

A tile ignores a message whose `v` it does not know.

### 5.4 Change notices

A module that keeps data sends a change notice after each change (source contract section 5.2). The engine turns notices into signals to viewers:

1. The live service listens to the event `changed` of the system `kickside.dashboards.data`. The module grants the service `events.subscribe` on `kickside.dashboards.data` and on no other system.
2. A read whose source gives notice keys in `$meta.changes.notices`, each with a `kickside.dashboards.notices` declaration for its reader, and whose mode would otherwise be `version`, is in `signal` mode (section 8). Its `live` carries `subscribe`, and the helper subscribes. It also carries `live.version`, as a read in `version` mode does. The helper asks for a version only while the tile has no subscription whose messages arrive (section 12.3).
3. `register` accepts any point. `activate` keeps a subscription only when the read gave notice keys, or when the point declares a signal to viewers or a stream. Otherwise it answers with no subscription, and the answer carries the `live` of its read, which the helper applies (section 8).
4. When registration fails (also at the limit of 200 subscriptions for each user), the helper keeps the version poll and the state of the tile, and tries again, with the waits of section 5.1.
5. The subscription holds the keys of its activating read, and each renewal read replaces them with its own: the endpoints pass the keys of the read they ran to the service with `activate` and `finish_renew`. The keys never come from the browser. A renewal whose read leaves `signal` mode answers 200 with that read. The helper ends the subscription and applies the `live` of that read. A refused read of the tile makes the helper end the subscription at once (a source refusal, section 5.1).
6. When a notice arrives, the service sends signals for its key at this rate: the first signal 250 ms after the first notice, then at most one signal every 2 seconds while notices go on, and one signal after the last notice. A signal message (section 5.3) goes to every active subscription that holds the key. The tile reads again as the viewer, joined like any signal. When that read fails, the helper tries it again as section 7 says.
7. The service keeps the time of the last notice of each key for 60 seconds. When `activate` or `finish_renew` installs a key that got a notice after the read of that subscription began, the service sends one signal.
8. A notice for a key that no subscription holds is dropped. A notice with a malformed `reader` or `target` is dropped and counted in the log, without its values.
9. Change notices work on one node. A host that serves one app from several nodes sets the core setting `change_notices: false`. Then no read gives `subscribe` because of notice keys, and the tiles keep the version poll. Delivery of change notices across nodes is later (Known limits, section 10).

A viewer sees a single change about one second after the module stored it: the 250 ms wait of the service, the 250 ms join of the helper, its random wait of up to 500 ms, and the read. A run of changes gives about one read every 2 seconds. A change in such a run waits at most 2 seconds for its signal, so its read starts at most 2.75 seconds after the change, and later only when an older read of the tile is still out or waits to be tried again. While the messages of a subscription arrive, the tile asks for no version. The renewal read every 30 seconds catches a notice that the bus lost.

## 6. Sending from a backend

A backend sends with the helper library `kickside.dashboards:live`. Nobody builds topics or finds hubs by hand.

```lua
local live = require("live")

-- A signal: "this point changed".
live.signal("app.orders:by_region", { region = "north" })

-- A stream to everyone who has the point open with these arguments (audience: page).
live.push("app.metrics:queue_length", { queue = "mail" }, frame)

-- A stream to one viewer (audience: viewer).
live.push("app.metrics:my_jobs", {}, frame, { user = user_id })
```

`live.signal(point_id, args, opts)`:
- For `audience: all`, it checks only the `public_args`: each one present must match its type in `args_schema`, none is required, and any other key is refused with `invalid_args`. It then fills in the topic and sends one message to `wippy.central`. A backend that sees a change knows the public arguments, not the viewer's other arguments, so `live.signal("app.sales:by_region", { region = "north" })` is accepted although the point also requires `measure` for a read.
- For `audience: viewers`, it checks the arguments against the whole `args_schema`, as a read does, and sends a signal to every subscription of this point with these arguments. When `opts.user` is set, only that user's subscriptions get it.

`live.push(point_id, args, payload, opts)`:
1. checks that the point declares a stream;
2. for `audience: viewer`, requires `opts.user`, and sends only to that user's subscriptions;
3. checks the payload against the point's output, and refuses it with an error that names the field;
4. refuses the call when the stream exceeds `max_rate_hz`;
5. gives the message the stream's next `seq`;
6. for each matching subscription, checks the payload against every tile of that subscription's page that reads this point, as a read does (tile contract section 4.3). A subscription whose tiles accept it gets the message on its topic, on its viewer's hub. A subscription whose tiles reject it gets an error message instead (section 5.3), and the tile shows a data error.

A refused call sends nothing. The library talks to one engine process that holds the subscriptions and the sequence numbers.

## 7. What the tile helper does

- It joins signals that arrive within 250 milliseconds into one read. The read then waits a random time of up to 500 milliseconds, so that the tiles and tabs that get one signal do not read in the same moment.
- While the page is hidden, a signal starts no read. The tile remembers it and reads once when the page shows. A renewal that begins after the signal covers it. Renewals go on while the page is hidden, so the subscription lives.
- A signal that the server sends while the WebSocket is down is lost. So a tile with a signal topic reads once each time the host reconnects the WebSocket (`@reconnect`), joined like a signal. The helper retries the first read of a tile if it fails or the server refuses it. The same rule applies to a read after a signal, a change notice or a reconnect. The read limit answers 429, for example when many tiles read at once after a reconnect. The helper retries after 1 s, 2 s, 4 s and so on, up to 60 s, until a read succeeds. A change that the helper sees during such a wait (a signal, a change notice, a reconnect or a new version) starts no read and does not reset the wait: the retry reads when its wait ends. Two answers of the version poll, `false` and a refusal, end the wait and start one read in place of the retry (section 12.3). Only a good read (a `denied` read too, because it clears the tile) or a new input of the tile (its first read, or another point or other arguments) resets the wait to 1 s.
- A request that reaches no server (a refused connection, or a 502, 503 or 504 that carries no answer of the engine) is tried again after at most 2 s (a version ask after at most 1.5 s), and this wait does not grow. It holds for a subscribe, a renewal, a read and a version ask. The growing waits protect a server that answers with errors. A server that restarts gains nothing from them.
- **The pulse.** While messages arrive, a tile asks for nothing until its next renewal. A server that stops takes the subscriptions with it, and the host does not always open a new WebSocket. The Web Host (checked in 1.0.74) reconnects only when the close code is not 1000. A Wippy server that stops in good order closes with 1000. So the page asks for a sign of life every 2 s with `GET .../points/{point}?pulse=1`. One request serves all tiles of the page. The engine answers `{ "state": "pulse" }` without a read, a function call or a read limit. The answer is the same for every caller and every point, so it tells nothing about a page. When the server was away and answers again, every tile renews its subscription at once. A subscription that is gone gives 404, and the tile subscribes again and gets the current data. A hidden page sends no pulse. A pulse that gets no answer within 5 s counts as no answer, so a proxy that holds the request delays this by at most that time.
- For a stream, it swaps in each new result in sequence order (section 5.2) and draws at most `max_rate_hz` times a second (tile contract section 7). With `replace`, only the newest result counts, so nothing is lost by drawing less often.
- It shows the time of the last message in the frame's footer. A stream message gives its `sent_at` as `computed_at` and as `data_as_of`, with the basis `fetched`, so the data time of the first read does not stay.
- During a read, the tile shows its state as its state display preference says (tile contract section 4.4). With the default, `keep`, it keeps its last value, so the tile does not flash a loading state.

## 8. Tile attributes and the envelope

The real-time settings travel in one object, `live`, both in the tile's `data-sources` attribute and in the result envelope:

```json
{ "refresh_ms": 30000,
  "signal": { "topic": "dash:orders:north:changed" },
  "version": { "poll_ms": 3000, "value": "v41" },
  "subscribe": { "url": "/api/v1/dashboards/pages/ops/points/queue/subscriptions" } }
```

The engine builds `live` for each read from the effective change mode of that read (source contract section 5). It takes the first that applies:
1. `refresh` with the declared `refresh_ms`, or `none` when the point declares no `refresh_ms`, when the version function answered `false` for the baseline of this read and the source's `$meta.changes.by` of this read is `version` or is not set. So a `false` baseline wins over `$meta.changes.by: version`;
2. the source's `$meta.changes.by` of this read;
3. the declaration.

When that mode is `version` and the read gives notice keys that all have a declaration (section 5.4), the mode is `signal`. A `$meta.changes` with `notices` and no `by` sets no mode by itself.

Each mode gives these fields. A declared signal to viewers and a stream do not depend on the mode. A generic point over source entries declares no signal to viewers: it gets `subscribe` only for a read in `signal` mode, so a read in `refresh` mode never subscribes, and no renewal read breaks the `min_refresh_ms` of a `refresh` source.

| Mode | Fields of `live` |
|---|---|
| `version` | `version` (`poll_ms`, and `value` when known), and the declared `signal` |
| `refresh` | `refresh_ms`: the largest of the declared `refresh_ms`, the source's `min_refresh_ms` and 5,000; and the declared `signal` |
| `signal` | the declared `signal`, `subscribe` when the read gives notice keys (section 5.4), and `version` as in the mode `version`. The helper asks for versions only while the tile has no subscription whose messages arrive |
| `none` | an empty object, `{}` |

**A result's `live` replaces the tile's settings.** When a read result has a `live` object, the tile helper applies it whole: a field that the object leaves out is off. The helper stops a poll, a timer or a signal topic that the new object no longer has, and starts what it adds. Only a result with no `live` object (an error answer, for example) keeps the settings of the `data-sources` attribute. So a generic point can poll one target and refresh another, and a target can move from one mode to another between reads.

The mode `none` gives `"live": {}` in the result envelope, so the helper stops every timer, poll and topic. That differs from a result with no `live` object. The engine sends the empty object although the compile step of the `data-sources` attribute leaves an empty `live` out.

When a poll answers `false` (section 12.3), the helper reads the key once, and the `live` of that read gives the new mode.

- `signal.topic` is present only for a signal with `audience: all`.
- `version` is present when the point declares a version function: `{ "poll_ms": 3000 }`. The tile asks for the version on this interval (section 12). In a result envelope it also carries `value`, the version that the engine took before it read the data (section 12.2), when the version function answered.
- `subscribe` is present when the point has a signal with `audience: viewers` or a stream, and for a read in `signal` mode with notice keys. The helper then subscribes instead of reading. When a result adds `subscribe`, the helper subscribes. When a result drops it, the helper ends the subscription.
- A page can turn a stream off for one tile with `"live": { "stream": false }` on the page's tile. The tile then uses signals or timed refresh. Its `data-sources` entry carries `"stream": false` in `live`, and the helper adds `stream=0` to each plain read of the input. The `live` of that answer then has no `subscribe` for a point whose only live part is a stream, and a `subscribe.url` with `?stream=0` for a point that also signals. A result envelope never carries `stream`.

## 9. For agents and module authors

- When a request asks for live data, pick a point whose catalogue entry has `live.signal`, `live.stream` or `live.version`. The page needs no code and no live setting: a tile of such a point updates by itself. A point with `live.version` shows new data a few seconds after its data changes, with no code in the module that wrote the data.
- A module author makes a point live by adding `live` to its declaration, and by calling `live.signal` or `live.push` where the data changes. When the data changes in code that the author does not own (a file load, a table copy), the author adds `version` instead: a function that returns a value that changes when the data changes. Then nobody calls `live.signal`.
- Do not watch another module's own events to send `live.signal`. The watcher depends on that module's event names, needs the right to send to every process, and a signal to `audience: all` tells every connected user which data changed and when. A module that keeps data sends the neutral change notice instead (source contract section 5.2), and the engine signals only the viewers who hold its key (section 5.4). A module that sends no notices gives a version function, which reads as the viewer and tells nobody else.
- A version function must be cheap and read-only. It runs once for each point and set of arguments that a page holds, every poll interval (3 seconds by default), as the viewer who has the page open. It returns a string or a number, for example a data version or a revision number. It returns `false` when the point has no version (section 12.3). The host must let viewers call it, as it lets them call the point's own function.
- Use `audience: all` or `audience: page` only for data that every user, or every viewer of the page, may see. When in doubt, use the defaults, `viewers` and `viewer`.
- A stream needs a tile that accepts its mode (tile contract section 7). The engine refuses a page that binds a stream point to a tile that cannot take it, unless the page turns the stream off for that tile.

## 10. Conformance

Signals:
- A signal for one point makes only the tiles bound to that point read again. Ten signals within 250 ms give one read.
- Signals that arrive while the page is hidden start no read. When the page shows, the tile reads once. A page that shows with no signal in between starts no read for a signal.
- `live.signal` and the engine fill in a topic with placeholders the same way. A placeholder value that is not allowed gives no topic, and nothing is sent.
- A signal with `audience: all` has only `public_args` values in its topic. A signal with `audience: viewers` reaches only the subscribed viewers, and a viewer of another page gets nothing.
- `live.signal` with `audience: all` accepts the public arguments alone, even when `args_schema` requires others, and refuses a key that is not in `public_args` or a public value of the wrong type. With `audience: viewers` it refuses arguments that do not pass the whole `args_schema`.

Change modes from the source (section 8):
- A read whose `$meta.changes.by` is `refresh` gives `live.refresh_ms` of at least the source's `min_refresh_ms` and no `live.version`. A read with `none` gives neither. Two targets of one point with different modes give each tile its own mode.
- A tile whose next read has no `version` stops its poll; a tile whose next read has no `refresh_ms` stops its timer. The declared settings of the `data-sources` attribute do not come back while results carry `live`.
- A version fixture moves from a version to `false` and back: the tile reads once after `false`, refreshes on the interval of the `refresh` mode, and polls again after a read with `version`. The mapper runs once for each read, and the rendered value follows the source.

Change notices (section 5.4):
- A read in `signal` mode with notice keys gives `live.subscribe` and `live.version`, and no `live.refresh_ms`. The helper subscribes, and asks for a version only while the tile has no subscription whose messages arrive.
- A subscription that is registered but whose WebSocket delivers nothing: the tile keeps asking for the version, and a change shows at the next poll. After an alive message or another message, the tile asks for no version. After a renewal that brings no message within 2 seconds, it asks again.
- A notice for a held key makes the tile read again within 2 seconds. Ten notices for one key within 250 ms give one signal. A notice for another key, or for a key that only another viewer holds, sends nothing to this viewer.
- 50 notices for one key within 10 seconds give at most 6 reads for each tile. A read that fails after a signal is tried again as section 7 says.
- A key that got a notice after the read of a subscription began gives one signal when `activate` or `finish_renew` installs it.
- `register` accepts a point with no signal to viewers and no stream. `activate` of a read with no notice keys, for such a point, answers with no subscription and the `live` of its read. A registration that fails, also at 200 subscriptions for one user, leaves the version poll running, and the helper tries again with backoff.
- A fixture tile moves from `version` to `signal` and back to `version`. The test counts the requests: one read at each move, the subscribe read at the move to `signal`, and no version ask while the messages of the subscription arrive. A renewal read that leaves `signal` answers 200, and the helper ends the subscription and applies the `live` of that read.
- A `false` baseline version gives `refresh` or `none`, also when the read says `$meta.changes.by: version`.
- With `change_notices: false`, no read gives `subscribe` because of notice keys, and the tiles keep the version poll.
- A subscription takes its keys only from its reads as the viewer. A subscribe request that names keys is refused or ignored.
- A renewal read that gives other keys replaces the keys. A renewal read in another mode ends the subscription, and the tile follows the `live` of that read.
- A viewer who loses the right to the data gets the refusal at the next read, at the latest at the next renewal, and no data after it.
- A refused read of a tile in `signal` mode ends its subscription. A read in `refresh` mode with notice keys gives no `subscribe`.
- Two tiles in `signal` mode: the viewer loses access to the table of one tile. That tile clears. The other tile still updates within 2 seconds. A page refusal ends every subscription of the viewer on the page.
- The service gets the keys only through `activate` and `finish_renew` from the endpoints. A subscribe request from the browser that names keys does not change them.
- A notice lost on the bus: the renewal read shows the change within 30 seconds.
- The live service subscribes only to the system `kickside.dashboards.data`. A module without `events.send` on `kickside.dashboards.data` cannot send a notice.

Version poll (section 12):
- A declaration with `version` that is not a function id is refused. `version` alone, and next to a signal or a stream, is accepted. A page whose tile reads a point with a `version` that names no entry, or an entry that is not a function, is refused at publish.
- A read of a point with `version` gives the tile `live.version.poll_ms`, and `live.version.value`, the version taken before the data of that read. A read of a point with no `version` has neither. A version function that fails or answers a bad value leaves out `value`, and the read goes on. A version function that refuses the viewer stops the read with `denied` and status 403.
- A version read (`version=1`) runs every check of a read up to the arguments, calls the version function as the viewer, answers `{ "state": "version", "version": ... }`, and does not run the function of the point. A viewer who may not view the page, and arguments that are not valid, get the answer of a normal read and no version, and the function does not run.
- A version that is not a string, a number or `false`, an error and a timeout of the function answer the state `failed` with a fixed code, and the text of the function stays out of the answer. A function that refuses the viewer answers `denied` with status 403.
- Version reads have a read limit of their own. They do not use up the reads of a page's tiles.
- The baseline of a key is the `live.version.value` of a normal read. Nothing is asked before a read ended. A version that differs from the baseline makes every tile that holds the key read again, once, like a signal, each after a small random delay. The same version starts nothing. Tiles on one page that hold the same point and arguments share one poll.
- A tile whose read after a change fails or is refused (also by the read limit) reads again with waits of 1, 2, 4 seconds and so on up to 60 seconds, until a read succeeds. A tile does not stay on old data after a change that it saw.
- The version `false` stops the poll of its key until the next full read of the key, and is never a change.
- The poll does not wait for or use the WebSocket. It pauses only for a tile whose subscription gets messages. With the socket never connected, a change shows at the next poll. When a working socket stops, the tile asks again 2 seconds after the answer of the next renewal, or at once when that renewal fails. A reconnect starts a renewal at once.
- A hidden page asks for nothing. When it shows again, also after a quick hide and show, the helper asks at once, resets its wait, and its tiles read once. A failed ask, and an ask with no answer in 10 seconds (it is aborted), waits twice as long as the last wait, up to 60 seconds. An ask that the read limit refuses (429) asks again after one interval plus a random part of one more, and the wait does not grow. An ask answered `denied` makes the helper read the key once, and a denial of that read clears every tile of the key (section 12.3). The poll stops when no tile holds the key, and an ask in flight is aborted.
- A viewer loses access while the page polls: the tile clears.

Streams and subscriptions:
- Two viewers with different access to the same rows open the same point with the same arguments. A push with `audience: viewer` and `user = A` reaches only A, and a push without `user` is refused.
- A forged subscription id, or a real one sent by another viewer, gets `404` and changes nothing.
- When the point's function starts refusing the viewer, the next renewal ends the subscription, the tile shows the denied state and drops its data, and no message reaches the viewer after that.
- A tile that stops renewing without sending anything loses its subscription after twice `renew_ms`.
- Publishing the page again ends its subscriptions, and the tiles subscribe again. Unpublishing or deleting the page ends them too.
- A subscription whose first read is denied never receives a message, including messages pushed while its read ran.
- A push sent while a subscription is being created, a repeated message, an older message and a late renewal result are applied in sequence order as section 5.2 says.
- Two renewal reads with the same `S` whose answers arrive in reverse order: the tile keeps the data of the later read. A renewal due while another runs does not start a second read at the same time.
- A payload that does not match the point's output is refused, and nothing is sent. A push above `max_rate_hz` is refused.
- A page that binds a stream point to a tile whose claim cannot take that stream is refused at publish. The same page with `"live": { "stream": false }` on that tile is accepted, and the tile uses signals or timed refresh.
- A payload that matches the point's output but not a tile's input schema reaches that tile's subscription as a `stream_error`, and the tile shows a data error.
- After the engine process restarts while the browser stays connected, every stream tile subscribes again within 60 seconds and shows new pushes.

### Known limits

- **A subscription made before a withdrawal.** The engine checks the viewer's right when it subscribes and when it renews. A subscription that was made before the right was withdrawn delivers until its next renewal is refused. If that renewal is late or never comes, it delivers until it expires: twice `renew_ms` after it became active or was last renewed. A page refusal of the same viewer (a renewal, a subscribe, or the plain read that answers a subscribe that cannot register) ends all of the viewer's subscriptions on that page at once (section 5.1). A subscribe cannot bypass this rule because it registers before its read. If the read passed before the withdrawal, the engine already knows about the registration when the refusal ends the viewer's subscriptions, even if the registration is still pending. A registration made after the refusal reads after the withdrawal, so the engine refuses it. A source refusal ends only the subscription of its own read, so a viewer who lost the right to the data of one tile still gets the updates of the other tiles. A subscription of the withdrawn data that has not read yet delivers until its next read or renewal is refused.
- **The right to send to the service is trusted for `signal` and `push`.** The service takes the viewer of `register`, `activate`, `begin_renew`, `finish_renew`, `abort`, `end_subscription` and `revoke` from the bearer token of the request. It checks the right to view as that viewer (section 5.1.1). A caller that can send process messages to the service but has no valid token of a viewer gets no subscription and cannot end or extend one. `signal` and `push` are backend operations, and they stay trusted: the service does not know who sends them. A caller with the right to send to the service can send a signal, deliver data to any viewer who has the point open, or inject stream data. So only trusted backend code may hold the right to send to the service for these two. A host that gives a viewer's scope the right to send processes messages (the harness does it with the policy `app.tests.live:policy_process`) must keep that in mind. The module grants the right to its own service actors only (`live_actor_policy` for the subscription service and the page service's policy `restorer_registry`).
- **The service checks the page, not the point's own rules.** The service checks the identity of the viewer and the right to view the page. It does not run the point's function check. A viewer with a valid token who may view the page can register and activate a subscription straight, with no read by the endpoint, and then receives the stream messages of that point for the arguments chosen. A point whose function refuses a viewer who may view the page is therefore not protected at the stream against that viewer. To close this, the service would have to run the point's read as the viewer on each registration and renewal. This change does not do that.
- **Bearer tokens in the request.** The token that proves the viewer travels in the message to the service, inside the runtime. The service never logs it and never stores it. The token stays valid as long as the store says so, and a token that the store revokes loses the proof on the next request. The endpoints read the token from the header, the query value `x-auth-token` or the cookie `x-auth-token`, with the names of the router options when the viewer may read them. A request whose router took the token from another place has no proof, and live updates for it fall back to timed refresh.
- **A change before the baseline.** The baseline is the version that the engine took before it read the data, so a tile never holds data that is older than its baseline. A result that carries no `value` (the version function failed or was slow, or an older engine) makes the first ask the baseline. A change that happens between that read and that first ask is then lost until the next change or the next timed refresh.
- **Cost of the poll.** Each point and set of arguments on an open page costs one call of the version function and one read limit token every poll interval, for each viewer. Ten viewers with five such points on their pages make about 17 calls a second at 3 seconds. A version function must be cheap. A page with more than about 30 such keys at 3 seconds exceeds the sustained rate of the version read limit (10 a second); some asks are then refused and asked again an interval later, so its tiles show new data later.
- **At most one read for each key and interval.** Two changes inside one poll interval give one read.
- **Failed asks.** A tile that only polls keeps its last data without a mark while every ask fails (section 12.3, step 5).
- **Signals to viewers together with slow runs.** For a point that has both, a change during a run can show only after the next renewal. A run that takes longer than `renew_ms` may never show its result, because each renewal starts a new run. Change notices do not have this limit, because a `computing` read ends that subscription.
- **Notice keys and the right to send to the service.** The keys of a subscription come from the endpoints, which read as the viewer. A caller that may send process messages to the service, and that has a valid token of its own, can hold keys of data that it may not read. It then learns when that data changes, never the data. This is the same trust as for `signal` and `push`.
- **False notices.** Any module with `events.send` on `kickside.dashboards.data` can send a notice for any reader. Each false notice costs one read, as the viewer, for each tile that holds the key.
- One node. Change notices, subscriptions, kept results, the page cache of the engine and the read limit in memory work on one node. A notice sent on another node reaches no subscription here. A host that serves one app from several nodes sets `change_notices: false` (section 5.4). Delivery of change notices across nodes, through the relay (`process.send` to the relay hub), is later.
- Two reads at page open. A tile in `signal` mode reads twice when the page opens: the first read, and the read of the subscribe request. The helper applies the second result. This cost is accepted.
- **A late subscribe answer.** A subscribe answer that arrives more than `ABORT_GRACE_MS` (5 seconds) after the tile stopped is lost, because the helper aborts the request. The server registered that subscription, and it delivers until it expires: at most twice `renew_ms`.

## 11. Changes in earlier versions

- `live_topic` becomes `live.signal.topic` with `audience: all`, and `refresh_ms` moves into `live`. The tile attribute and the envelope carry `live` in place of both.
- The signal payload becomes `{ v: 1, kind: "signal" }`. 0.0.1 sends `{}`, which the new helper still accepts as a signal.
- Signals to viewers, streams, the subscription endpoints and the `live` helper library are new.
- The version poll is new: `live.version`, `live.version.poll_ms` in the object `live`, the version read `?version=1` with `state: "version"`, and the setting `live_version_poll_ms`. They are additive. The contract stays `live`.
- Version 0.0.11: the change modes of the source contract decide the `live` settings of each read (section 8); `$meta.version` replaces the baseline (section 12.3); `live.signal` with `audience: all` checks only the `public_args` (section 6). Before, it checked the whole `args_schema`, so a point with a required argument outside `public_args` could not be signalled from a backend that knows only the public ones. `audience: viewers` keeps the full check.
- Version 0.0.11: change notices (section 5.4) put a read in `signal` mode, and such a read gives `subscribe`. The helper subscribes and ends subscriptions as each result's `live` says.
- A read in `signal` mode carries `live.version`, and the moves between modes are fixed (sections 5.4 and 8). A source refusal ends only its own subscription (section 5.1). A signal for one key has a rate (section 5.4). A `denied` version ask makes the helper read the key once (section 12.3). Change notices work on one node, and `change_notices: false` keeps the version poll (section 5.4).
- Parameters in a stored query: `params` in the address of subscribe, renew and end (section 5.1). Additive.
- Specification section 7.4 lets a stream tile subscribe by itself and get its topic from its data or options. Here the engine gives the topic and the helper subscribes, so a plugin author writes no protocol code.

## 12. The version poll

Change detection is part of the core. In the host's table store, the `describe` call needs the caller's own read right on the table and has no service bypass, so a background identity can never read the version of such a table. The version is therefore read as the viewer.

A backend that writes data does not always call `live.signal`. A file load into a table, a copy refresh or a record save run in code that the dashboard module does not own. The point declares a version function instead. The tile asks for the version, and reads the point again when the version changes. A tile shows new data a few seconds after the data changes, with no code in the module that wrote the data and no setting on the page.

### 12.1 The version function

`live.version` is the registry id of a function. It is called with `{ point_id, args }`, where `args` are the effective arguments of the tile (the page's constants and the bound values of the read, as the point's own function gets them). It returns:
- a string of at most 512 characters, or a finite number. `1` and `"1"` are different versions. The tile only compares a version with the last one. It shows it nowhere.
- `false`: this point has no version for these arguments (section 12.3).
- anything else, or an error, is a failed call.

The function must be cheap, because it runs once for each key every poll interval. It must only read. It must give a value that changes when the data of the point changes. A value that changes more often than the data costs one extra read for each tile each time.

### 12.2 The version read

The tile asks with the endpoint of the point read: `GET /api/v1/dashboards/pages/{page}/points/{point}?args=...&version=1`. The endpoint is already open to the viewers of a page, so a host needs no new grant for it. The read:
1. does every check of a normal read up to the arguments: the host's access binding and the right to view the page, the stored page, the read limit, the point in the page, its declaration, the arguments of the page and their schema. A viewer who may not view the page gets the answer of a normal read (status 403 or 404) and no version.
2. calls the version function **as the viewer**, with the deadline of the point (`deadline_ms`, 10 seconds by default). The function of the point does not run. (A normal read calls it too, with a deadline of at most 3 seconds, to give the tile its baseline, section 12.3.)
3. answers `{ "point": "...", "state": "version", "version": <string, number or false>, "computed_at": "...", "args": { ... } }` with status 200. The answer has no data. A page with a parameter in its stored query sends `params`, and its `args` is absent or an empty object. When these values give no rows, the version is `false` and the answer has no `args` (data point contract section 4.1.2).

Failures use the states of a normal read. The state `failed` has status 200 and the code `source_error`, `timeout` or `bad_version` (a result that is not a string, a number or `false`). If the function refuses the viewer, the answer is `denied` with status 403. If the point has no version function, the answer is `undeclared` with status 400. The state `rate_limited` has status 429. The text of the function never goes into an answer.

**Read limit.** Version reads have a bucket of their own, the same size as the bucket of normal reads (burst 60, 10 tokens a second, for each viewer and page), kept under the page id with the suffix `#version`. A normal read does not use it, and a version read does not use up the reads of the tiles. One page with up to about 30 keys at the default interval of 3 seconds stays inside the rate; more keys on one page are slowed by the limit: a refused ask is asked again after one to two intervals.

### 12.3 What the tile helper does

The helper of a tile that has `live.version` in its data source (or in a read result) joins the poll of its key. The key is the point and its effective arguments on one page. Tiles on one page with the same key share one poll, so a page asks once for each key and interval, however many tiles show it. The polls are kept on `globalThis`, so tile packages with their own copy of the helper share them. Two helper versions that keep different fields for a poll do not share it: each asks on its own (versions 0.0.10 and 0.0.11 are an example).

1. **Baseline.** A normal read of a point with `version` takes the version first, then runs the point's function, and gives the version in `live.version.value`. When the result's `$meta.version` is present, it replaces that value: it is the version of the data that the read returned, so it is exact (source contract section 5.1). The deadline of this call is the point's `deadline_ms`, at most 3 seconds. The poll starts with that value after the first read of the key ends, so the data on screen is never older than the baseline and nothing is asked before. A result with no `value` makes the first ask the baseline. The value of a later read does not replace a baseline: the next ask sees the difference and every tile reads again. A tile can also join a running poll with data of another version, for example when its read began before a change and ended after the poll started. The helper keeps the version of each tile's last read. When the answer of the next ask differs from it, that tile reads once for that version, also when the version of the poll did not change.
2. It asks every `poll_ms` (`live_version_poll_ms`, 3000 by default, at least 1000; a number below 1000, also 0 or a negative number, counts as 1000). A different version makes every tile of the key read again, once, by the same path as a live signal (section 7: signals within 250 ms join into one read). Each tile waits a random time of up to 1 second first, so many tiles do not meet the read limit together. A tile whose read is refused or fails reads again with waits of 1, 2, 4 seconds and so on up to 60 seconds, until a read succeeds, so it never stays on old data after a change that it saw. A new version seen during such a wait starts no read and does not reset the wait (section 7). A version of `false`, a `denied` ask or an ask with status 404 (steps 3 and 5) reads at once in place of the retry, and the wait that has built up stays. While a tile follows a slow run (`computing`), a new version does not start the run again: the tile reads once more after the run ends. The same version starts nothing.
3. **No version.** A version of `false` means the point has no version for these arguments (a database query with no cheap version is an example). The helper stops asking for that key and never counts `false` as a change. It reads the key once, and the `live` of that read gives the mode that applies now (section 8). A later full read that has `version` starts the poll again, and the answer of that read is the new baseline.
4. **Hidden page.** A hidden page asks for nothing. When it shows again (the helper listens to `visibilitychange`, so a quick hide and show counts), it asks at once, resets the wait of step 5, and every tile of the key reads once, because a change may have passed.
5. **Errors.** An ask that reaches no server is asked again after the normal interval (section 7). Another failed ask (a status that is not 200, 403, 404 or 429, a body that is not a version, or no answer in 10 seconds, after which the ask is aborted) waits twice as long as the last wait, up to 60 seconds. A good answer ends the wait. An ask that the read limit refuses (429) is not a failed ask: the source works and the bucket was empty for a moment. The next ask comes after one interval plus a random part of up to one more interval, so the keys of a page spread out, and the wait does not grow. A change is then seen within about two intervals of the next free token, not after up to 60 seconds. The last baseline stays, so a change during the outage is read after it. A failed ask does not change what a tile shows. Two answers are not failed asks, and each makes the helper read the key once, as for `false`:
   - A `denied` ask (status 403: the version function refuses the viewer). When that read is `denied` too, it clears every tile of the key, as any denied read does. Without this, a viewer who lost the right would keep the old data on screen.
   - An ask with status 404 (the page is gone, or a host hides it from this viewer). When that read gets 404 too, every tile of the key shows the error, and data that it still shows is marked as stale. The read is tried again with the waits of step 2, and a good read starts the poll again.
6. The poll ends when the last tile of the key leaves, and an ask in flight is aborted.

**Independent of the socket.** While a tile has a subscription whose messages do not arrive, the poll of its key asks twice as often (every `poll_ms / 2`, at least 1000 ms) and spreads the reads over 500 ms. With the default settings a change is then on screen within 3 s. The poll is a plain HTTP read. It does not wait for or use the WebSocket or the relay. It pauses for a tile only while messages arrive on the topic of the tile's subscription. The helper learns that from the alive message of the subscribe and of each renewal, or from any other message whose `v` it knows. A renewal that fails, or that brings no message within 2 seconds after its answer, starts the poll again. With the socket never connected, a change that happens shows at the next poll. When a working socket stops without a reconnect and the server goes on, the poll starts again 2 seconds after the answer of the next renewal. The renewal starts at most 30 seconds after the last one, and it fails when it has no answer in 20 seconds. A signal and a version poll can both be declared for a point; a change then arrives by whichever comes first, and the joined reads stay one read.

### 12.4 Identity: who calls the version function

The version function runs as the viewer who has the page open, with that viewer's scope. So:
- it sees exactly what the viewer may read, and it refuses a viewer whom the data refuses. The host grants nothing extra, and no background identity exists. A host that lets viewers call the point's own function must also let them call the version function (for example, list it in the host's member policy for `funcs.call`).
- it may read data that depends on the viewer's rights. The version then differs between viewers, and each viewer's tiles read again on the changes that viewer can see. A version function that needs the whole table's version for a viewer who sees some rows must return a value that covers what that viewer sees.
- the result is never sent to another viewer and never shown.

The cost is one call of the version function for each key and viewer in every poll interval, as section 10 (Known limits) says.

### 12.5 Settings

The requirement `kickside.dashboards:live_version_poll_ms` (default 3000) writes the interval into the entry `kickside.dashboards:live_settings`. The engine reads it with each read and gives it to the tile in `live.version.poll_ms`. A value below 1000 counts as 1000, and a value that is not a number counts as 3000.
