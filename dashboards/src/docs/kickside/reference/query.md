<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Query reference

A query goes into the `query` argument of the point `kickside.dashboards.data:rows`, for the source `kickside.dashboards.data:readable`. There are two kinds of query:

- **Grouped.** It has `measures`, and optionally `group_by`.
- **Plain rows.** It has no `measures` and no `group_by`. It takes `filters`, `order`, `limit`, `joins` and an optional `columns` list.

## Measures

A measure has `op`, `field` and `as`. The `op` is `sum`, `avg`, `count` or `ratio`. `sum`, `avg` and `ratio` need a `field`. `count` takes an optional `field`. A measure may also have `of` (a joined table), `over` and `filters`.

The measure `ratio` takes `field` and `over`. It is the sum of one column divided by the sum of the other, and null when the second sum is 0. The reader must declare derived functions for it.

## Group by and buckets

`group_by` is a field name, or an object. `{ "field": ..., "bucket": ... }` groups a date or datetime column. `{ "field": ... }` with no bucket makes each value of the column one group. `{ "field": ..., "of": ... }` names a column of a joined table. The bucket is `year`, `quarter`, `month`, `day`, `month_of_year` or `day_of_week`.

## Filters

`filters` has the fields `field`, `op`, `value` and `of`. The `op` is `eq`, `ne`, `lt`, `lte`, `gt` or `gte`. The query and all its measures together take at most 32 filters.

A measure may carry `filters` in the same form, so that one row can hold two periods. The reader must declare filtered aggregates, otherwise the read is refused.

### Relative dates

A filter value may be a relative date: `{ "date": <anchor>, "shift": { "days", "months", "years" } }`.

- The anchor is `today`, `week_start` (Monday), `month_start`, `quarter_start` or `year_start`, in UTC. It is resolved when the data is read.
- A shift of months keeps the day, or goes to the last day of a shorter month. 31 March minus 1 month is 28 February, or 29 in a leap year. The days of the shift are added last.
- The column must be a date or datetime column. A datetime column gets the start of the day, written without a zone like the column itself. Use `lt` with the next day for "up to and including today".
- The resolved dates are part of the version token, so a tile with a relative date reads again at midnight.

Revenue this month against the same days of last month, in one row for a KPI tile:

```json
{"measures": [
  {"op": "sum", "field": "revenue", "as": "value", "filters": [
    {"field": "booked_on", "op": "gte", "value": {"date": "month_start"}},
    {"field": "booked_on", "op": "lt", "value": {"date": "today", "shift": {"days": 1}}}]},
  {"op": "sum", "field": "revenue", "as": "previous", "filters": [
    {"field": "booked_on", "op": "gte", "value": {"date": "month_start", "shift": {"months": -1}}},
    {"field": "booked_on", "op": "lt", "value": {"date": "today", "shift": {"months": -1, "days": 1}}}]}
]}
```

## Plain rows

A query with no `measures` and no `group_by` returns rows. `columns` lists names, or `{field, of, as}` for a joined column. Without `columns`, the read returns the columns of the plain read. The order may name any column of the table. The limit is complete, like a top N. When the reader has a row id (`@id`), the read adds it as the last order key, so a tie on the order field gives the same rows on each read. The newest ten rows:

```json
{"order": [{"field": "booked_on", "direction": "desc"}], "limit": 10, "columns": ["booked_on", "region", "revenue"]}
```

## Order of groups

Without `order`, a group by a text field is sorted by the first measure, largest first, then by the group name. A group with no name comes last only among groups that have the same value in the first measure. A group by a time bucket stays in time order. An `order` of the author always wins.

## Month of the year and day of the week

The buckets `month_of_year` (Jan to Dec) and `day_of_week` (Mon to Sun) put several years on one axis. The store reads a month or a day bucket, and the source folds the rows after the read.

- A month or day with no value in any measure is dropped.
- A month that has not come yet is null, not 0, also for a `count` with a filter.
- These buckets have their own order and take no `order`.
- An additive measure (`sum`, `count`) adds the values of the same month in different years.
- `avg` and `ratio` work with `month_of_year` only, and they need a filter that keeps one year. A read refuses them when two years give a value for the same month. With `day_of_week` the query is refused for these two measures, because a weekday has many days in one year. Use `sum` or `count` there.
- A month with a zero divisor in a `ratio` is null.
- When the store gives only some of its groups, or the limit of the read cuts the folded groups, the read is partial with the warning `group_cap`. A `limit` in the query is a top N and stays complete.

Revenue per month, this year and last year:

```json
{"group_by": {"field": "booked_on", "bucket": "month_of_year"},
 "measures": [
   {"op": "sum", "field": "revenue", "as": "this_year",
    "filters": [{"field": "booked_on", "op": "gte", "value": {"date": "year_start"}}]},
   {"op": "sum", "field": "revenue", "as": "last_year",
    "filters": [{"field": "booked_on", "op": "gte", "value": {"date": "year_start", "shift": {"years": -1}}},
                {"field": "booked_on", "op": "lt", "value": {"date": "year_start"}}]}]}
```

## Query mistakes

A query that is wrong in itself is refused with the kind `INVALID`, the code `invalid_query` and a sentence that names the wrong part. See [data sources and mappers](../guides/data.md).
