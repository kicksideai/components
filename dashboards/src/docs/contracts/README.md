<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Dashboards contracts

The contracts define how other modules work with `kickside/dashboards`. They say how a web component claims that it is a tile, what data a tile needs, and how the tile reads that data and stays current. They also say how a data module supplies sources and mappers, and how an agent learns all of this before it builds a page. Each contract gives the exact fields, answers and limits. They are written for a person who builds a tile, a data point or a host feature, and for an agent that reads the catalogue and writes page plans.

Every contract below is version 1, and all of them ship with `kickside/dashboards` 0.1.0.

## Contracts for tiles and data

| Contract | Id | What it covers |
| --- | --- | --- |
| [Tile interface](tile.md) | `kickside.dashboards:tile` | The claim of a tile in its `view.component` entry: type, inputs, fields, options, events, sizes and CSS parts. |
| [Data point](data-point.md) | `kickside.dashboards:data_point` | How a module declares a data point, how a tile reads it through the REST interface, shapes, empty cells, slow results and actions. |
| [Real-time](live.md) | `kickside.dashboards:live` | Signals, streams and the version poll that keep a tile current. |
| [Source](source.md) | `kickside.dashboards:source` | How a source returns rows with the age of the data, partial results, versions, change notices and kept results. |
| [Mapper](mapper.md) | `kickside.dashboards:mapper` | How a module declares a mapper that changes rows into the shape that a tile needs. |
| [Discovery](discovery.md) | `kickside.dashboards:catalogue` | The catalogue that an agent reads first, the build request, the publish request, and the tools that read, change, capture and review a page. |

## Contracts for host apps

| Contract | Id or setting | What it covers |
| --- | --- | --- |
| [Page access](access-host.md) | `kickside.dashboards:page_access` | A host binding that decides who may create, view, edit and remove each page. |
| [Page opener](page-opener.md) | `kickside.dashboards:page_opener` | A host binding that opens a page in a browser on the server, so that polish needs no open page of a person. |
| [Page routes](page-routes.md) | `kickside.dashboards:page_routes` | Whether the generated pages claim routes and navigation items in the Web Host. |
| [Page component](page-component.md) | `dashboard-page-view` | The web component that shows a dashboard inside a host document. |
| [Page CSS](page-css.md) | `style.css` of a page | The CSS of one page: the selectors, the style variables of the tiles and the refused rules. |

## JSON Schemas

The module ships JSON Schemas for the contracts in `src/docs/contracts/schemas/`. The tests of the module check their examples.

| Schema | What it describes |
| --- | --- |
| `tile-claim.schema.json` | The tile claim of the tile contract. |
| `catalogue.schema.json` | The catalogue document of the discovery contract. |
| `mapper.schema.json` | The mapper declaration. |
| `publish.schema.json` | The publish request and its answers. |
| `agent-tools.schema.json` | The inputs and answers of the agent tools. |

## Registry entries

Each contract is also a registry entry of type `wippy.documentation.page` in the namespace `kickside.dashboards.docs`. Its `data.content` holds the Markdown text, so an agent can read a contract by its id. The catalogue lists these entries.

## Rules for a change

A contract is versioned by its id. A change that a tile, a data module or a host must follow is a new contract version, or it is listed in the release notes of the module under the changes to check before an upgrade. The last section of each contract lists the changes of earlier versions.

## What the contracts do not support

- Streams that append rows, and streams on points with a mapper. Live streams replace the whole result.
- Mapping code that a page carries itself. A page names a declared mapper and sets its parameters.
- Point kinds other than `function`.
- Shared pages whose reads run as the publisher. Every read runs as the person who views the page.
