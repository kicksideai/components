<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# The source http

`kickside.dashboards.data:http` reads JSON from a public HTTPS address. It is a source of the contract `kickside.dashboards:source`. See [show web data](../guides/web-data.md) for examples.

## Target

```json
{ "url": "https://example.org/data.json", "records": "data.items", "entries": false }
```

| Field | Meaning |
|-------|---------|
| `url` | Required. A text that starts with `https://`, at most 2,048 bytes. |
| `records` | Optional. A path with dots to the records, at most 4 keys deep. |
| `entries` | Optional. A boolean. `true` gives one row `{ key, value }` for each key of the object at the path. |

No other field is accepted. The source takes no `query`.

## Rows

| At the path | Rows |
|-------------|------|
| A list of objects | One row for each object. |
| One object | One row, with its keys as columns. |
| One object, with `entries: true` | One row `{ key, value }` for each key, in the order of the keys in the text. |

A column takes the type of its values. A column with mixed types is text. A missing value or `null` is an empty cell. A read takes its columns from all returned records. DescribeSource takes them from its sample of 20 records. A list of simple values in a record is text joined by `, `. Other lists and objects stay JSON text.

## Address rules

The source accepts only addresses that are safe to fetch. It refuses:

- an address that does not start with `https://`;
- an address with user information, with unsafe characters, or with a port other than 443;
- a host that is a private or reserved address, or a host name that is not a public name;
- a redirect (a 3xx answer).

All of these give one error: kind `invalid`, code `address_not_allowed`, text "The address is not allowed.". The tools show "This address is not allowed. Use a public HTTPS address.". The text gives no reason.

## Limits

| Limit | Value |
|-------|-------|
| Size of the answer | 2 MB, on the wire and after decoding |
| Time of one fetch | 5 seconds |
| Rows in a read | 1,000 (`max_rows`) |
| Rows in a sample (DescribeSource) | 20 |
| Fetches at the same time, in all | 4 |
| Fetches at the same time, for one user | 2 |
| Wait of a third fetch of one user | up to 5 seconds, then `fetches_busy` |
| Pause of a host after a timeout | up to 30 seconds |
| Time between two reads of a tile | at least 60 seconds |

The settings are in the entry `kickside.dashboards.data:http_settings`. The counts of the fetch limits are kept in memory and are lost on a restart.

## Warnings of DescribeSource

When a query parameter of the address is named like a key or a token (`key`, `api_key`, `token`, `secret`, `password`, `auth`, `signature` and similar), DescribeSource returns a warning with the code `secret_in_address`. The warning names the parameter and never repeats its value. Take the key out of the address.

## Errors

A read that fails gives one of these codes. The viewer sees a fixed text. DescribeSource shows the sentence.

| Code | Sentence of DescribeSource |
|------|----------------------------|
| `address_not_allowed` | The address is not allowed. |
| `host_timeout` | The host did not answer in time. Try again. |
| `host_paused` | The host did not answer in time a moment ago. It is paused for up to 30 seconds. Try again later. |
| `fetches_busy` | Too many of your fetches run now. Try again in a moment. |
| `bad_status` | The answer has status N. |
| `too_large` | The answer is too large. The limit is 2 MB. |
| `not_json` | The answer is not JSON. |
| `no_records` | Nothing readable at the records path. The sentence names up to 10 root keys. |
| `invalid_args` | The arguments are wrong, for example an unknown target field or a row limit out of range. |
| `source_error` | Any other failure. |

## Change mode

The source uses the mode `refresh` with `min_refresh_ms: 60000`, and `shared: true`. So one result serves all viewers of the same address, and a page reads again at most once a minute.
