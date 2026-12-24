<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Data sources and mappers

Tiles read data through the point `kickside.dashboards.data:rows` and a data source. The plugin brings two sources. Both run as the viewer, so a tile shows only what its viewer may read.

## The `readable` source

`kickside.dashboards.data:readable` reads a table of a data store, such as a Storage table. A page names the table as `{ reader, target }`. For a Storage table:

```json
{ "reader": "kickside.data:readable.readable:reader", "target": "kickside.data:readable:demo_sales" }
```

A query can group, aggregate, filter, order and join. The [query reference](../reference/query.md) lists every field. A read gives a version token, so a tile can notice a change.

The source is shared: the core keeps one result for all viewers of a page. This is safe because the readable contract gives access per target, not per row. Do not use a reader binding that gives different rows to different viewers of one target with this source.

A member needs Storage 0.1.4 or later to read a Storage table through this source.

When the contract `kickside.data:readable` is missing, the list of the source fails with the code `contract_unavailable`. When one binding gives no list, the field `unavailable` names it, as `{ "reader": "<binding id>", "error": "denied" }` or with `"error": "failed"`, and the tables of the other bindings still show.

## The `saved_query` source

`kickside.dashboards.data:saved_query` reads a saved Database Explorer query as the viewer. It checks access to the saved query and to its database connection first. The viewer needs both.

## The mapper

The mapper `kickside.dashboards.data:rows_to_frame` turns the rows into a dashboard frame. The README of `kickside/dashboards` lists the point arguments and the mapper parameters.

The removed mapper `kickside.dashboards:dataset_frame` is gone. See [update from 0.0.5](update.md).

## Listing and describing sources

An agent finds data with the tools `ListDataSources` and `DescribeSource`. `ListDataSources` lists the sources and up to 50 tables of each. `DescribeSource` gives the columns, sample rows and warnings of one table.

## Errors in a query

A query that is wrong in itself is refused with the code `invalid_query` and a sentence that names the wrong part, for example `has no column 'ratting' (did you mean rating?)`. The sentence holds names from the query and from the table. It holds no row value and no server detail. The adapter shows the sentence to the builder of a page and gives a viewer a fixed text.

When the store refuses the form of a fixed filter value, the builder sees the reason. For example, a datetime column takes a moment written `YYYY-MM-DDTHH:MM:SS`, with no zone.
