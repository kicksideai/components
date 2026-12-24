<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Known limits

## Web data

- The source `http` reads JSON only, from public HTTPS addresses. It has no way to send a key, a token or a cookie.
- An answer may be 2 MB and take 5 seconds.
- A read gives at most 1,000 rows. DescribeSource shows 20 sample rows.
- The source takes no `query`. A page that needs a total or a group applies a mapper.
- A page reads web data at most once every 60 seconds.
- One user runs at most two fetches at a time. The module runs four in all.
- After a timeout, a host is paused for up to 30 seconds.
- The counts of the fetch limits are kept in memory. A restart clears them.
- A redirect is refused.

## Rows and mappers

- A mapper reads at most 10,000 rows. `project_series` also makes at most 10,000 periods.
- A result cut by a row limit is `partial`, and a mapper cannot change that.
- A mapper adds up only the rows that it gets. For a total, set no limit. The mappers `bucket_by_time`, `sum_by`, `top_n` and `project_series` need all rows (`needs_all_rows: true`).
- `top_n` takes `n` from 1 to 100.

## Change notices

- A tile that holds a subscription renews it every 30 seconds. A lost notice shows at the next renewal.
- A notice declaration counts only in the namespace of its reader.
- A module must send notices from a long-lived process, not from a request handler.

## Agent tools

- ListDataSources shows up to 50 targets for each source. It calls `list` of every source each time, because it searches the targets.
- DescribeSource shows up to 20 sample rows, and its sentences are cut to 300 characters.

## Access

- The adapter grants no access. Each data module grants its own functions.
- The adapter reads the entry `kickside.dashboards:live_settings` of the core to learn whether change notices are on. If the core renames that entry, the tools report `version` instead of `signal`. A tile still updates by the version poll.
