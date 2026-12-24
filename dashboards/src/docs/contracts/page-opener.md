<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Page opener contract v1

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

A dashboard page draws its own pictures for polish, so polish needs a browser that shows the page. By default this is the open page of the person. Another module can offer a browser on the server. It binds the contract `kickside.dashboards:page_opener`, and the host sets the dependency parameter `kickside.dashboards:page_opener_binding` to the id of this binding. The default is empty: there is no server browser, and polish uses the open page of the person.

Polish uses a server browser first, then the open page of the person, and then it waits.

## Functions

| Function | Input | Answer | Time limit |
|---|---|---|---|
| `open` | The fields below | `{ browser, expires_at }`, or `{ unavailable, message }` | 60 seconds |
| `state` | `{ lease_id }` | `{ state, reason, message }` | 5 seconds |
| `close` | `{ lease_id }` | `{ closed }`, a Boolean. `true` also for a lease that is closed or unknown | 10 seconds |

A lease is one opened page. Fields of `open`:

| Field | Meaning |
|---|---|
| `lease_id` | A UUID that the core makes |
| `first_run_id` | The id of the first run. A run that continues after a break keeps it. |
| `round` | The number of the round, from 1 |
| `user_id` | The person who owns the run |
| `page_id` | The id of the dashboard page |
| `path` | The path of the page in the app. It starts with `/` and has no query and no hash. |
| `width`, `height`, `theme` | 1440, 900 and `light`. The page draws the other sizes and themes by itself. |
| `trigger` | `user_request` or `automatic`. It never changes during a run. |
| `first_version` | `true` when no person and no agent changed the page after its first build. A version from polish is no change. |

- `browser` is the name that the status shows to people, at most 60 bytes.
- `expires_at` is a UTC time in RFC 3339. The core uses no lease for longer than two hours.
- `message` is one sentence for the status, at most 300 bytes. It must hold no secret.
- `unavailable` is `off`, `not_installed`, `not_ready`, `not_configured`, `busy`, `daily_limit`, `only_on_request` or `failed`. An unknown reason counts as `failed`.
- `state` is `open`, `failed` or `closed`. An error of the kind UNAVAILABLE means that the state is not known at the moment. The core then treats the lease as working and asks again later.
- `closed` is `false` when the page or its sign-in is still there. The opener then tries again by itself until each of them ends. The core does not call `close` again, and the run goes on as usual.

## What the opener does

1. It opens `path` with the query `?lease=<lease_id>` and no other query. The page answers only the picture requests of this lease. It shows no overlay and starts no waiting run.
2. It answers when the page is loaded. After 60 seconds without an answer the core calls `close`. The core can also call `close` while `open` still works, for example after a stop. An opener that finishes after a `close` closes its page itself.
3. It closes a page at `expires_at`, also when the core never calls `close`. A crash of the app can prevent the call.
4. The core calls it with the security actor of the person who owns the run. The opener refuses a call when `user_id` is not this actor.

The core gives the opener no address of the app and no sign-in.

## What the core does

- It asks once at the start of each round. While a round waits for a browser, it asks again every 60 seconds when the last reason was `busy`, `not_ready` or `failed`. It waits up to 60 minutes with one of these reasons, and up to 10 minutes otherwise. Then the run waits for the open page of the person, for 24 hours.
- A page that accepts no picture request within 10 seconds missed it, or is gone. When `state` then says `open`, or gives no answer, the core sends the request to this page once more. It sends nothing more when the run was stopped in the meantime. Only after a second miss, or another state, does it close the lease. A page can miss a request when `open` answers before the dashboard in it has started.
- When a lease fails during a round, it opens at most one more in this round. Then it uses the open page of the person.
- It calls `close` once for each lease: after the round, after a stop and after an error. When a stop closes a lease while `open` still works, it calls `close` again after `open` ends, because the page can come after the first `close`.
- It accepts a picture only from the page that the request names. An answer of another page gets status 409. An answer of a closed lease gets status 404.

`PolishStatus` shows the browser in use, or the reason and the message of the opener.
