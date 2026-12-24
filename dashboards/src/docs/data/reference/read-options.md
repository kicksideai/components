<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Read options

The point `kickside.dashboards.data:rows` is an open point (`mapping: open`). It has `meta.source_arg: source`, so a page names the source entry in the argument `source`.

## Arguments

| Argument | Meaning |
|----------|---------|
| `source` | The id of a source entry. |
| `target` | A target that the source accepts. Pass a target from the list unchanged, including object ids. |
| `limit` | A row limit. An integer of 1 or more. The `max_rows` of the source is the upper bound. A value over the bound is refused. |
| `query` | An object. Only a source that declares a `query_schema` takes it. The source runs the grouping, the measures, the filters and the order itself. A source without `query_schema` refuses a read with `query`. |

A read option is not part of the target. Two reads of one target with different options read the same data.

The source `http` takes no `query`. A page that needs a total or a group over web data applies a [mapper](mappers.md) to the rows.

## The answer

The read runs as the signed-in user, in the security context of the user. The answer is the rows and a `$meta` table with:

- `version`: the version of the data.
- `changes`: the change mode (`signal`, `version` or `refresh`).
- `data_as_of`: when the data is from, when the source knows it. The source `http` takes it from the header `Last-Modified`.
- `completeness`: `complete` or `partial`.
- `warnings`: a list of codes and messages.

## Limits and partial results

A source never returns more rows than `limit`. When more rows exist, it returns the rows it has with `completeness: partial` and one warning with the code `row_cap`. This holds for every cut by a row limit, whether the page or the source set the limit. A result with no row left out is complete.

A partial result stays partial after a mapper. A sum over partial rows is a partial sum. The tile shows "Partial".

Four mappers need all rows: `bucket_by_time`, `sum_by`, `top_n` and `project_series` declare `needs_all_rows: true`. With `kickside/dashboards` 0.1.0, an author who builds or changes a page gets the error `partial_rows` when the page chose one of these mappers for a source that gives only a part of its rows. When the data point declares the mapper, it is a warning. A read of a published page is not refused. With `kickside/dashboards` 0.0.11 to 0.0.13, the flag has no effect.

So:

- For a list of the first rows, set a limit. The tile shows "Partial", and that is correct.
- For a total or a group, set no limit. A mapper then adds up all the rows. If the source has more rows than its `max_rows`, the result is partial.

When data is large, prefer a source that groups and sums by itself with a `query`.

## The busy answer

The source `http` lets one user run two fetches at the same time. A third read of the same user waits for a free place, up to 5 seconds. When no place frees up in that time, the read fails with the code `fetches_busy` and the text "Too many of your fetches run now. Try again in a moment.". A page with many tiles on public addresses therefore loads all of them in most cases.

After a fetch to a host times out, that host is paused for up to 30 seconds. A read to a paused host fails at once with the code `host_paused`.

## A wrong query

The point refuses a wrong query with kind `invalid` and the code `invalid_query`. The text names the wrong part: the source takes no query, the query is not an object, or the place in the query that does not match the `query_schema` of the source. `kickside/dashboards` 0.1.0 shows this text to the author who builds the page, and never to a viewer. Version 0.0.1 of the adapter gave the code `invalid_args`, and a program that calls `rows_read` or `rows_version` itself and looks for it must also look for `invalid_query`.

## Errors

A failed read gives an error with a kind and a code. The `rows` point and the viewer show a fixed text. An agent that calls DescribeSource sees one fixed sentence for the causes that it can change. See [troubleshooting](../troubleshooting.md).
