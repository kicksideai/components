<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Polish

Polish improves the layout of a page after an agent built or changed it. A polish run takes pictures of the page, reviews them, and lets a polisher agent change the page in rounds until the review meets the quality goal. The exact tool answers are in section 10.5 of the [discovery contract](../contracts/discovery.md).

## When a run starts

The requirement `kickside.dashboards:polish_mode` decides who starts polish:

- `auto`, the default, starts a run after each `BuildDashboard` and `ChangeDashboardPage` that published a page. A check, a version that polish published and a restored version start no run.
- `on_request` starts a run only when the person asks and the agent calls `StartPolish`.
- `off` starts no run. `StopPolish`, `PolishStatus` and `RestorePolishRevision` still work on earlier runs. Any other value also turns polish off, and the app logs a warning that names the value.

A problem with polish never makes a publish fail. Before a run starts, the module checks the models of `polisher_model` and `reviewer_model`. When one of them is missing or lacks a needed ability, no run starts, and the agent reports `polish_unavailable` with the setting, its value and what to change.

There is one run for each version of a page. A second start for the same version returns the same run, and a start for a newer version stops the older run.

## What a round does

1. It takes a picture of the page at each run width and in each run theme. By default these are 1160 and 390 px, in the light and the dark theme.
2. It measures faults in the page, for example cut text, hidden or empty content, text with a low contrast and large blank areas. Each measured fault is a hard finding, and each hard finding names a change that clears it.
3. A reviewer model scores the pictures for beauty, task fit and impact, from 0 to 100, and adds soft findings and suggested moves.
4. A polisher agent changes the page to clear the findings and raise the scores. It keeps the tiles, the data and the title of the page, and it keeps the values of a chart visible.

## Which browser polish uses

A page draws its own pictures, so a round needs a browser that shows the page. It uses the first browser that it finds, in this order:

1. A browser on the server. A host module offers one through the contract `kickside.dashboards:page_opener`, and the host sets `kickside.dashboards:page_opener_binding` to the id of that binding. Nobody has to keep the page open. The [page opener contract](../contracts/page-opener.md) describes the binding.
2. The open page of the person. The module uses it for an automatic run only while the person allows it.
3. When there is no browser, the run waits. It waits for 24 hours from its start or from its last round. When the person opens the page in that time, the run goes on where it stopped. The waiting time does not count against the minutes of the run.

`PolishStatus` shows the browser in use, as `user` or `server` with its name. When the browser on the server gave no page, it also gives the reason and the message of the page opener.

## What the person sees

When a run uses the open page of the person, the page shows a message over the board:

> An agent is testing the layout of this page
>
> It checks the page in this tab at several sizes and improves it. You see the final result when it is ready. Please keep this tab open.

The message has the buttons "Show the page now" and, for an automatic run, "Turn off automatic polish in my browser". For a run that the person asked for, the second button is "Stop the test". A person who turned automatic polish off can turn it on again at the end of the page.

When the run ends, the message says "The layout test is finished", and the page loads its final version. When the person chose to see the page during the run, a line at the end of the page says "The final version of this page is ready", with a button to show it.

A run on a browser on the server shows nothing on the page of the person.

## How a run ends

A run ends in one of these states:

| State | When |
| --- | --- |
| `done` | The review met the quality goal at every width and theme, with no hard finding. A run also ends as `done` when an earlier version met the goal, and the module publishes that version again. |
| `done` with `below_goal` | The best version has no hard finding, but its impact stayed below the goal. See the text below the table. |
| `paused` | A limit was used, or the page still has a hard finding and more rounds could not clear it. `pause_reason` says why. The person can continue a paused run, except after a used limit. |
| `stopped` | The person or the agent stopped the run. |
| `failed` | The workflow of the run failed, or the run could not start. |

A run ends as `done` with `below_goal` when more rounds could not improve the page, and its best version has no hard finding and reaches the goal for beauty and task fit. Only the impact stayed below the goal. The module publishes the best version again, and `below_goal` names each score that stayed below its goal.

A round that brings no fewer hard findings and no gain of at least 3 points in beauty or impact counts as a flat round. After two flat rounds, more rounds cannot improve the page, and the run ends. At the end of every run, the best reviewed version of the page stays published. `RestorePolishRevision` publishes an earlier revision of an ended run again.

The cleanup deletes an ended run when its last change is more than 90 days old. A run can be continued or restored until the cleanup has deleted it. The published page stays.

The agent reports the end in the chat. For a run that ended `done` with `below_goal`, it says that the page is good to use and gives the reached scores and the goal of each score that stayed below it. It never says that the goal was met.

## Settings

All settings are requirements with defaults. Set a dependency parameter to change one.

| Requirement | Default | What it sets |
| --- | --- | --- |
| `kickside.dashboards:polish_mode` | `auto` | Who starts a run: `auto`, `on_request` or `off`. |
| `kickside.dashboards:polish_max_rounds` | `5` | The most rounds of a run. |
| `kickside.dashboards:polish_max_minutes` | `30` | The most active minutes of a run. Waiting for a browser does not count. |
| `kickside.dashboards:polish_max_tokens` | `2000000` | The most model tokens of a run. |
| `kickside.dashboards:polish_widths` | `[1160, 390]` | The widths that a run reviews. Each is one of 1440, 1366, 1280, 1160, 768 and 390. |
| `kickside.dashboards:polish_themes` | `[light, dark]` | The themes that a run reviews. |
| `kickside.dashboards:polish_min_scores` | beauty 80, task fit 80, impact 80 | The quality goal of a run. Each score is a number from 0 to 100. |
| `kickside.dashboards:polisher_model` | `class:smart` | The model of the polisher agent. It must be able to use tools. |
| `kickside.dashboards:reviewer_model` | `smart` | The model of the reviewer. It must read images and give structured output. |
| `kickside.dashboards:page_opener_binding` | empty | The browser on the server. Empty means that polish uses the open page of the person. |

A model setting is a model name or a model class. Write a class for the polisher as `class:<name>`. `StartPolish` can lower the limits of one run, and a continued run keeps its limits.

## Host needs

Polish uses `wippy/llm` for the review and `wippy/dataflow` for its rounds. Both are dependencies of the module. The [quick start](quick-start.md) lists the bindings of Dataflow and Session.
