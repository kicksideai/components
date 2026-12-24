<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/dashboards: overview

`kickside/dashboards` connects `kickside/dashboards` to Kickside. The core module `kickside/dashboards` stores dashboard pages as data and draws them. This plugin gives those pages what a Kickside app needs: data from Kickside sources, a place in the navigation, owners and sharing, and agent tools.

## What the plugin brings

- **Data sources.** `kickside.dashboards.data:readable` reads a Storage table. `kickside.dashboards.data:saved_query` reads a saved Database Explorer query. Both run as the viewer. See [data sources and mappers](guides/data.md).
- **Navigation.** Pages that the viewer may open show in the group "Dashboards". The page opens inside the Kickside shell with the Kickside page header. See [navigation and page header](guides/navigation.md).
- **Sharing and access.** A new page is private to its creator. Share and Delete in the page header use the Kickside Share dialog and the Kickside deletion. See [sharing and access](guides/sharing-and-access.md).
- **Agent and MCP tools.** Two traits give an agent or an MCP client the tools to find data, store a sheet, build a page, read it and change it. See [agent and MCP tools](guides/agent-and-mcp.md).
- **Page status.** The page header shows "Live" when the page updates by itself, the age of the data, and the number of tiles that failed.
- **A summary line.** `WriteSummaryLine` lets an agent write one checked sentence about the numbers of a page. See [a summary line written by an agent](guides/summary-line.md).
- **Polish in a server browser.** The plugin opens the page for polish in a browser on the server when `wippy/browser` is installed and a browser is on. See [polish](guides/polish.md).

## What it needs

| Module | Version | Why |
| --- | --- | --- |
| `kickside/dashboards` | 0.1.0 or later | The core. It has the page opener contract and the polish overlay that the plugin uses. |
| `kickside/dashboards` | 0.0.2 or later | The `rows` point and the mappers. The instructions of the MCP trait use the mapper `project_series`, which comes with 0.0.2. The plugin declares the adapter. |
| `any module implementing `kickside.data:readable` (such as `kickside/workflows`) or `kickside.data:definable`/`loadable`` | 0.1.4 or later | Members can read Storage tables through the `readable` source. |
| `wippy/browser` | 0.0.1 or later, optional | Only for polish in a server browser. The plugin does not declare it. |
| `kickside/contract`, `kickside/component`, `kickside/ui` | as declared | Kickside already has them. |

## How a page reads data

A tile names a data entry. The data entry uses the point `kickside.dashboards.data:rows` with a source, a target and a query. The source reads rows as the viewer, and the mapper `kickside.dashboards.data:rows_to_frame` turns the rows into the frame that the tile needs. A read gives a version token, so a tile notices a change without a full read.

## Where to go next

- New to the plugin: [install in a Kickside app](guides/install.md), then [your first dashboard](guides/first-dashboard.md).
- Writing a query: [query reference](reference/query.md).
- Something does not work: [troubleshooting](troubleshooting.md).
- Upgrading: [update from 0.0.5](guides/update.md).
- Writing a sentence about a page: [a summary line](guides/summary-line.md).
