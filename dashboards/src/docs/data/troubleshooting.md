<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Troubleshooting

When a preview or a tile fails, call the tool DescribeSource for the source and the target. It gives the reason in one sentence. A viewer of a page sees only a fixed text.

## A tile shows no rows

- **The user has no access.** A source function is not granted to the user. Grant the functions of the source to the users who may read it. The adapter grants none.
- **The source id is wrong.** Call ListDataSources and use an id from the list.
- **The target is wrong.** Pass a target from the list unchanged.

## "Partial" shows on a tile

The read was cut by a row limit. This is correct for a list of the first rows. For a total, set no limit. If the source has more rows than its `max_rows`, group and sum at the source with a `query`.

## Failures of the source http

Each failure has a code. DescribeSource shows the sentence of the code.

- `address_not_allowed`: the address is not allowed. Use a public HTTPS address with no user information and no port other than 443.
- `host_timeout`: the host did not answer in 5 seconds. Try again.
- `host_paused`: the host timed out a moment ago, and it is paused for up to 30 seconds. Try again later.
- `fetches_busy`: the user has two fetches running, and no place freed up in 5 seconds. Try again in a moment. A page with many tiles on web data may need fewer tiles.
- `bad_status`: the answer has a status outside 200 to 299. The sentence names the status. Check the address.
- `too_large`: the answer is over 2 MB. Use a smaller address, for example one with a filter in it.
- `not_json`: the answer is not JSON. Check that the address gives JSON.
- `no_records`: nothing is readable at the records path. The sentence names the keys at the root and marks those that hold a list or an object. Use a path that leads to a list of objects or to an object. Use `entries: true` only on an object.
- `invalid_args`: a target field is unknown, or the row limit is out of range. Use only `url`, `records` and `entries`, and a limit from 1 to 1,000.

## An error `partial_rows` while you build a page

The page uses a mapper that needs all rows (`bucket_by_time`, `sum_by`, `top_n` or `project_series`) on a source that gives only a part of its rows. Set no row limit, or use a source that groups and sums by itself with a `query`. See [read options](reference/read-options.md).

## An error `invalid_query` while you build a page

The text names the wrong part of the query: the source takes no query, the query is not an object, or a place that does not match the `query_schema` of the source.

## A warning about a key in the address

DescribeSource warns when a query parameter of the address is named like a key or a token. Every viewer of the page can see the address. Take the key out of the address. The source `http` is for open data.

## A tile does not update

- With a notice declaration, check that the declaration is in the same namespace as its source, and that the module sends notices from a long-lived process. See [send change notices](guides/send-notices.md).
- Without a declaration, a tile asks for the version on a timer. A web source updates at most once every 60 seconds.
- A lost notice shows at the next renewal, within 30 seconds.
