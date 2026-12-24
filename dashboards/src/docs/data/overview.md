<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Data adapter: overview

The data adapter connects the dashboard pages of [`kickside/dashboards`](https://hub.wippy.ai/kickside/dashboards) to data. It does not store data. A module that owns data declares a source, and the adapter reads it for the user who looks at the page.

## How it works

1. A data module declares a registry entry of type `kickside.dashboards.source` that implements `kickside.dashboards:source`. The entry names the functions `describe` and `read`, and can name `list` and `version`.
2. A page uses the point `rows`. The page names the source entry and a target, for example one board or one web address.
3. The adapter finds the source entry by its type. An entry of another type or another contract is ignored.
4. The adapter calls the `read` function of the source in the security context of the signed-in user. The source decides what that user may read.
5. The rows come back with `$meta`: the version of the data, the change mode, and, for a cut result, the mark `partial`.
6. The page can apply a mapper to the rows. The module has six (see [mappers](reference/mappers.md)).

The adapter grants no access. Each data module grants its own functions to its own users.

## Parts of the module

| Part | What it does |
|------|--------------|
| Point `rows` | Reads a source and gives its rows to a page. |
| Source `http` | Reads public HTTPS JSON. See [the source http](reference/http-source.md). |
| Mappers | Turn rows into a frame, a series, a category list or one record. |
| Tools | ListDataSources and DescribeSource let an agent find and test a source. |
| Policies | `reader` and `http_fetch`. A host gives them to its users. |

## Change modes

A tile must show new data. The change mode of a read says how the tile learns about a change:

- `signal`: the data module sends a change notice, and the tile reads again at once. See [send change notices](guides/send-notices.md).
- `version`: the tile asks the source for a cheap version on a timer and reads when the version changes.
- `refresh`: the tile reads again after a fixed time. The source `http` uses this mode, with at least 60 seconds between reads.

## Where to go next

- To add the adapter to an app, read the [quick start](guides/quick-start.md).
- To give your own data to dashboards, read [ship a source](guides/ship-a-source.md).
- To show a public JSON address, read [show web data](guides/web-data.md).
