<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Show web data

The source `kickside.dashboards.data:http` reads JSON from a public HTTPS address. It needs no code. A user picks it as the source of the point `rows` and gives an address.

## Before you start

The user needs the policy `kickside.dashboards.data:http_fetch`. See [host policies](../reference/host-policies.md).

The address is part of the arguments of the tile. Every viewer of the page can see it, and it is written to server logs. So it must hold no key or token. The source has no way to send a credential. It is for open data.

## Read a list of objects

For an answer like this one:

```json
{ "data": { "items": [ { "name": "A", "n": 1 }, { "name": "B", "n": 2 } ] } }
```

use this target:

```json
{ "url": "https://example.org/items.json", "records": "data.items" }
```

Each object is one row, and each key is a column. The path `records` uses dots. Leave it out when the list is at the root of the answer.

## Read one object

An object at the path, or at the root, is one row with its keys as columns:

```json
{ "rates": { "EUR": 0.9, "GBP": 0.8 } }
```

With `"records": "rates"`, this gives one row with the columns `EUR` and `GBP`. Use this form to show single values, for example in a KPI tile.

## Read an object as a list of keys

When the keys are the rows, add `"entries": true`:

```json
{ "url": "https://example.org/rates.json", "records": "rates", "entries": true }
```

This gives one row `{ key, value }` for each key, in the order of the keys in the text: one row for `EUR` and one for `GBP`. Use this form for a chart with one bar for each key. `entries` works only on an object. On a list it gives the error `no_records`.

## Lists inside a record

A list that holds only text, numbers and true or false becomes one text cell with the values joined by `, `. For example `["US-CT","US-DE"]` becomes `US-CT, US-DE`. An empty list, a list with `null`, a nested list and a list of objects stay JSON text.

## Test the address first

Use the tool DescribeSource before you put the address in a tile. It shows the columns and up to 20 sample rows. When a read fails, it gives the reason in one sentence. See [troubleshooting](../troubleshooting.md).

## Limits

An answer may be 2 MB and take 5 seconds. A read gives at most 1,000 rows. The page refreshes at most once every 60 seconds. See [the source http](../reference/http-source.md) for all limits.
