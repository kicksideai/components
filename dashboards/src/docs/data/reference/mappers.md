<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Mappers

A mapper turns the rows of a source into the shape that a tile needs. A mapper is a pure function. It gets `{ rows, params, args, context = { time_zone, output } }` and returns the output, or `nil` and a message. Each mapper has type `kickside.dashboards.mapper` and reads at most 10,000 rows. The module has six mappers.

## Rules for all mappers

- Only `number` values are summed or compared. A `decimal` (a string) or a value of the wrong type gives an error that names the column.
- Empty cells are left out of a sum and of a count of a column. `value: "*"` counts rows.
- A row with an empty group cell (missing, null or an empty string) goes into a group named `(empty)` in `sum_by`, `bucket_by_time` and `top_n`. The sums stay complete. A group cell that is not text gives an error that names the column.
- No rows give a frame with its fields and no rows. `first_row_to_record` gives an empty record.
- A column named in the parameters that is missing from every row is an error.
- A partial input stays partial. A mapper cannot change `completeness` or the warnings of the source.
- `bucket_by_time`, `sum_by`, `top_n` and `project_series` declare `needs_all_rows: true`. With `kickside/dashboards` 0.1.0, an author who builds a page gets the error `partial_rows` when such a mapper reads a partial source. See [read options](read-options.md).

## rows_to_frame

Gives a table frame with the columns that the parameters list, in that order. Rows keep their input order.

Parameter `fields`: a list of `{ from, name?, type, role?, unit?, additive?, nullable? }`.

- `from`: the source column.
- `name`: the field name. The column name when missing.
- `type`: `number`, `decimal`, `string`, `date`, `time` or `boolean`.
- `nullable`: `true` when a missing value becomes an empty cell. The default is `false`, and a missing value is then an error.

## bucket_by_time

Groups rows into day, week or month buckets of a time column. It sums a value or counts rows, and can split by a group. It gives a series frame sorted by bucket, then by group.

Parameters: `time` (the date or timestamp column), `bucket` (`day`, `week` or `month`), `value` (the column to sum, or `"*"` to count rows) and optional `group`.

A date or timestamp is bucketed in `context.time_zone`. A week starts on Monday. A bucket is named by its first day as `YYYY-MM-DD`. The time zone names need the time zone database of the runtime.

## sum_by

Groups rows by the values of one text column and sums one or more number columns. It gives a category frame with one row for each value, sorted by that value in byte order.

Parameters: `by` (the column to group by) and `values` (the columns to sum, at least one).

## top_n

Gives the `n` rows with the largest value of a number column, largest first, as a category frame. Rows with equal values keep their input order.

Parameters: `by` (the text column that names each row), `value` (the number column to rank by), `n` (1 to 100) and `other`.

The mapper adds up the rows with the same name before it ranks the names, so it gives one row for each name. This needs `context.output` to mark the value field `additive: true`. When the field is not additive, a name in more than one row is an error, and the mapper refuses the rows.

With `other: true`, a last row named "Other" holds the sum of the other names. This also needs an additive output field. When one of the `n` names is `Other`, the last row is named "All other names".

For the largest single rows, use `rows_to_frame` with a query that has `order` and `limit`. This works only when the `query_schema` of the source accepts these fields.

## project_series

Adds up a number column for each period of a date column. It gives a series frame with the fields `period` (the first day of the period), `kind` and `total`. After at least two complete periods, it projects the next periods.

Parameters:

- `time`: the column with the date, as text in the form `YYYY-MM` or `YYYY-MM-DD`. Another value is an error that names the row and the column.
- `value`: the number column to add up.
- `complete`: optional. A count column. A period is complete when each of its rows has a count above zero in this column. Without `complete`, every period is complete.
- `period`: `month` (the default), `week` or `day`. A week starts on Monday.
- `method`: `average` (the default) uses the average of the last complete totals. `trend` uses a straight line through them, placed by their position in the calendar.
- `ahead`: the number of periods to project, 1 to 12. The default is 3.
- `window`: the number of last complete totals that the projection uses, 2 to 24. The default is 6.

The rows can come in any order. `kind` is `actual` for a complete period, `so far` for a period that is not complete, and `projected` for a projection. `total` is rounded to whole cents and is `additive: true`.

A period without rows has the total 0. It is `so far` only when an earlier period is not complete and no later period is complete. A period `so far` is not part of the projection. When the first projected period is the period `so far`, the series has two rows for that period.

The series can span at most 10,000 periods.

For a chart, use a `bar` chart with `period` as x, `total` as y, `kind` as the colour and `open_period: false`, because `kind` already marks the running period. A stacked chart adds the `so far` total and the projected total of the same period together.

To make the count column for months, ask the source for a grouped query. The description of the mapper gives an example.

## first_row_to_record

Builds a record from the first row. Use it for one sentence or one set of values.

Parameter `fields`: the columns to keep. All columns when missing.
