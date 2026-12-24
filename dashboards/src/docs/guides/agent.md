<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Build a page with an agent

A chat agent can build a dashboard page from one request, read a page and change it. A host app gives an agent the dashboard tools through a trait. The exact inputs and answers are in sections 4 and 10 of the [discovery contract](../contracts/discovery.md) and in the schema `agent-tools.schema.json`.

## Add the trait

Add the trait `kickside.dashboards.agent:trait` to an agent of the host app. The host app needs `wippy/agent`. The trait gives the agent its instructions and the dashboard tools.

A host whose agents accept only traits that it marks itself can expose the tools through its own trait. That trait calls the build function of `kickside.dashboards.agent:trait`, so nothing is copied. Section 3 of the discovery contract shows how.

The trait and its tool schemas add about 15,000 tokens to the fixed prompt of the agent. Keep the `token_checkpoint_threshold` of the session (`wippy/session`) above the whole fixed prompt of the agent, which is the system prompt, every trait and every tool schema. When the threshold is lower, the session compacts the conversation after every step, the agent loses the page that it has just read, and it reads the page again instead of changing it.

## The tools

| Tool | Right | What it does |
| --- | --- | --- |
| `DashboardCatalogue` | none | Lists the data points, tile types, mappers and sources that the agent may use, with their fields and examples. |
| `PreviewDataPoint` | `dashboards.publish` | Reads a data point as the person, so the agent sees real data before it builds. |
| `BuildDashboard` | `dashboards.publish` | Checks a request for one to three pages, stages every page and publishes them together. |
| `ReadDashboardPage` | `view` on the page | Returns a page with its revision, parameters, tiles, rows and settings. |
| `ChangeDashboardPage` | `dashboards.publish` | Applies 1 to 20 changes to a page as one new revision. |
| `CaptureDashboardPage` | `view` on the page | Takes one picture of a published page at a width from 364 to 1920 px. |
| `ReviewDashboardPage` | `view` on the page | Lets a reviewer that did not build the page score one revision from its kept pictures. |
| `DesignGuide` | none | Returns the design rules for a kind of page. |
| `StartPolish`, `StopPolish`, `PolishStatus`, `RestorePolishRevision` | the owner of the run | Start, stop and follow a polish run, and restore an earlier revision of a run. |

The rights `dashboards.publish` are on `kickside.dashboards:pages`.

## How the agent builds a page

A person asks in the chat, for example "Show my monthly spending with a projection for the next months". The agent then works in this order:

1. It reads the catalogue and chooses the data points, the mappers and the tiles.
2. It previews the data, so that the field names and the values are real.
3. It sends one request to `BuildDashboard`. The tool checks every page, stages them, and publishes them together. When a check fails, nothing is published, and each error names the page, the tile and the field, so the agent can fix the right place.
4. It gives the person a link to each page.

The number of fix rounds is limited by `kickside.dashboards:agent_fix_rounds`, 5 by default. After the last round, the agent stops and asks the person.

## Limits of a build

- A build has one to three pages. A page has at most 30 tiles and at most 12 different data entries.
- A page gives `rows` or its own `layout`, not both. A page with five or more placed tiles needs `page_type`, which is `story_report`, `operations`, `lookup`, `kpi_wall`, `comparison` or `other`. A `story_report` sent as rows gets the answer `composition_preferred` with a suggested arrangement. A hand-written layout on such a page needs `layout_reason`.
- A build never replaces a page that exists. A title is unique for each owner.
- A page with an action or an `artifact` tile needs `confirmed: true`, and the agent sets it only after the person agreed in the chat.

A build has a `build_id`, which the answer returns also after a timeout. A retry with the same request and id returns the stored result with `replayed: true`. An unfinished build answers `build_in_progress` until the module removes it.

## How the agent changes a page

The agent reads the page with `ReadDashboardPage`, by its id or by its title, and sends the changes to `ChangeDashboardPage` with the revision that it read as `base_revision`. The changes add, remove or move tiles, set the main tile of a row, change parameters and arguments, change the design settings of the page or of a tile, change the data of one tile, or replace the whole layout. Fields that the change does not name stay as they are. When someone else changed the page in the meantime, the answer is `revision_conflict` with `current_revision`, and the agent reads the page again.

A page with its own layout and no rows cannot move a tile by row. On such a page, a change that adds or removes a tile must replace the layout with `set_layout`.

## Page links

The agent gives each page as a link. Set `kickside.dashboards:page_link_base` when the pages open under a host path, for example `/dashboards`. Set `kickside.dashboards:public_origin_env` to the name of an environment variable that holds the public address of the app, for example `https://example.com`, so that the links are complete.

## Pictures and reviews

`CaptureDashboardPage` asks a browser that shows the page to draw it, and returns the picture with the revision, the width and the tiles that the browser reports as cut. The agent takes pictures without asking each time only after the person allowed it in that chat. A picture stays in the agent session and goes to the model provider with the later steps. A host that must not send page pictures to a model provider keeps the trait out of that agent.

`ReviewDashboardPage` reads the pictures that the module kept for a revision. It turns measured faults, for example cut text or text with a low contrast, into hard findings, and it makes one model call through `wippy/llm` for the scores and the other findings. The model of `kickside.dashboards:reviewer_model` must read images. The [polish guide](polish.md) explains how polish uses both tools.

## After a build

With the default `polish_mode: auto`, the module starts polish after each build or change that an agent published. The answer of the build carries a short polish message for the agent. The agent then tells the person to open the page and to keep it open until polish ends, unless `PolishStatus` names a browser on the server.
