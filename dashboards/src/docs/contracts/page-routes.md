<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Page routes

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

Set the dependency parameter `kickside.dashboards:page_routes` to control whether generated dashboard pages claim routes in Web Host. The default is `true`.

The boolean `false` and the string `"false"` turn off the core route claims. Generated entries omit `meta.mountRoute` and set `meta.announced` to `false`, so Web Host lists neither a route claim nor a navigation item for the page. Other values keep route claims and navigation on when the default access binding is active. A host access binding always turns them off.

With core routes off, the host must serve the dashboard URLs and set `kickside.dashboards:page_link_base` to its path prefix. Agent page links and inspect links use that prefix. An empty or invalid base leaves links on the bare page route.

Every generated entry stays a `view.page`, so access checks and the catalogue continue to work. Read `meta.route` to get the stored page route. For entries from older versions, read the route from `meta.mountRoute` by removing the `/:part(.*)*` suffix.

The next reconcile pass updates existing entries after the setting changes. Stored dashboard routes still conflict with each other and with route claims from other modules.

## Polish on a page

These routes let a signed-in person see and control their own polish run on one page, and save the choice about automatic polish. A host can use them, for example for a switch in its settings. `{id}` is the page id. The paths start with the public API path of the app, for example `/api/v1`.

| Route | Body | Effect |
|---|---|---|
| `GET /dashboards/pages/{id}/polish` | None | Reads the run and the choice |
| `POST /dashboards/pages/{id}/polish/show` | `{ "run": "<run id>" }` or none | Hides the overlay of the active run for the rest of this run. The run continues. |
| `POST /dashboards/pages/{id}/polish/stop` | `{ "run": "<run id>" }` or none | Stops the active run. The page gets its best reviewed version, as with `StopPolish`. |
| `PUT /dashboards/pages/{id}/polish/automatic` | `{ "on": false }` | Saves the choice of the person |

`run` names the run that the person sees, as `run.id` of the answer below. Without it, the route takes the active run.

**The choice** belongs to the person, not to the page or the browser. It is the same on every page and on every computer. Without a saved choice it is on. With `on: false`, no automatic run uses an open page of this person. An active automatic run on this page stops with its best version. On another page it leaves the browser at once, also in the middle of a picture, and it can use no open page of this person again. It goes on there when the host has a [page opener](page-opener.md). Without one it stops with its best version too. A run that the person asked for still uses the open page. If the automatic run cannot be stopped, the choice is still saved and the run cannot use this browser again. The answer then shows the run with `active: true`.

Each route answers status 200 with the same object:

```json
{
  "automatic": true,
  "run": {
    "id": "0197f0c2-5d1e-7c3a-9b1f-2f6a4c8e1d00",
    "state": "running",
    "trigger": "automatic",
    "overlay": true,
    "active": true,
    "round": 2,
    "max_rounds": 5,
    "minutes": 4
  }
}
```

- `automatic` is `false` only when the person turned automatic polish off and the setting `polish_mode` is `auto`. In the other modes no run starts by itself, so the value is `true`.
- `run` is the active run of this person on this page, or else the newest one. The member is missing when there is none.
- `state` is `starting`, `running`, `stopping`, `waiting`, `done`, `paused`, `stopped`, `failed`, `superseded`, `expired` (nobody opened the page for 24 hours) or `not_started` (the automatic start found no model). Treat an unknown state as ended.
- `trigger` is `user_request` or `automatic`.
- `overlay` tells if the page must show the overlay now. Do not work it out from the other members.
- `active` is `true` while the run works. It is `false` while the run waits for a page.
- `minutes` counts the working time. The time without a page does not count.

| Status | When |
|---|---|
| 400 | The body of `automatic` has no boolean `on`. The body of `show` or `stop` is not a JSON object, is longer than 1024 bytes, or has a `run` that is not a text. |
| 401 | Nobody is signed in |
| 404 | The page is missing, or the person has no right to view it. Both give the same answer. `stop` also gives 404 when the person has no active run on the page. |
| 409 | The run could not be stopped |
| 500 | The run could not be read, or the choice could not be saved. Ask again. Do not take this answer for the end of the run. |

Each route needs the right to view the page. A run of another person gives the same answer as no run.

The relay sends the message `dash:polish` with `{ "page_id": "<id>" }` to the open pages of the person when the run or the choice changes. The message has no other data. Read the route again after it.
