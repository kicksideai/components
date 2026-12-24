<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/dashboards: overview

`kickside/dashboards` stores dashboard pages as specs. A spec names data points and tiles. The engine checks the spec, builds the layout from the sizes that each tile claims, and creates a `view.page` entry for the page. It serves the data, live updates and actions of the page as the person who views it, and it repairs the generated entries after a restart.

A person writes a spec and publishes it through the API, or a chat agent builds the page from one request. After an agent builds or changes a page, polish can review the page in a browser and improve its layout.

## Guides

- [Quick start for a host app](guides/quick-start.md) adds the module to an app and binds the database, the router, the web server and the process host.
- [Build a page by hand](guides/build-a-page.md) writes a page spec, publishes it, and changes it with revisions and retries.
- [Build a page with an agent](guides/agent.md) adds the agent trait and explains the build, read and change tools.
- [Data points, sources and mappers](guides/data.md) declares the data that tiles show, and keeps it current.
- [Tiles](guides/tiles.md) describes the built-in tiles, their options and sizes, and how a module adds its own tile.
- [Polish](guides/polish.md) explains how a polish run reviews and improves a page, which browser it uses, and its settings.

## Contract reference

The [contract reference](contracts/README.md) lists the contracts between the module and the modules that supply tiles, data points, sources, mappers and host features. Each contract gives the exact fields, answers and limits.

## Words used in these pages

| Word | Meaning |
| --- | --- |
| Page spec | The JSON document of a page: its title, route, parameters, data entries, tiles and rows or layout. |
| Tile | A web component that shows data on a page, for example a number, a chart or a table. |
| Data point | A declared function that returns data in a known shape. A tile reads it through a data entry of the page. |
| Source | A declared function that returns rows, with the age of the data and how the data changes. |
| Mapper | A declared function that changes rows into the shape that a tile needs. |
| Revision | The number of times a page was published. A change must name the revision that it is based on. |
| Polish run | A series of rounds in which an agent reviews pictures of a page and improves its layout. |

## Limits

- A page keeps a revision counter for conflict checks. The module keeps no history of older versions, no drafts and no undo.
- The API prefix of the page app is `/api/v1`.
- Live streams replace the data of a tile. Streams that append data and streams on points with a mapper are not supported.
- Browser tests of a host app run in that app. A passing test of the module does not prove the import map, the routes or the drawing of the host.
