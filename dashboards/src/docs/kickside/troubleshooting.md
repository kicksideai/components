<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Troubleshooting

Each entry names a failure, the cause and the fix.

## A page does not open and says "This page must be built again"

The page uses the removed point `dataset` or `block`, or the removed mapper `dataset_frame`. The page request answers HTTP 500 with the code `page_broken`. Build the page again on the `rows` point. See [update from 0.0.5](guides/update.md).

## Publishing a page fails with `undeclared_point`

The page names a data point that is not installed. Replace the data point with `kickside.dashboards.data:rows`. The answer names one data point at a time, so fix and publish again until it passes.

## A member sees `denied` in a Storage tile

Storage is 0.1.3 or earlier, or the member has no READ on the table. Update Storage to 0.1.4 or later, and give the member READ on the table. An administrator is not affected.

## A member opens a link and sees "Surface not available"

The page is private, or it does not exist. Both show the same screen. Ask the owner to share the page with the member.

## A member sees a page but its tiles show no rows

A share gives access to the page and not to its data. Share the table, or the saved query and its connection, with the member.

## A query is refused with `invalid_query`

The sentence names the wrong part. Typical causes:

- A name that is not a column of the table. The sentence may suggest a similar name.
- A relative date on a column that is not a date or datetime column.
- A filter on a measure or a `ratio` when the reader does not declare filtered aggregates or derived functions.
- `avg` or `ratio` with the bucket `day_of_week`. Use `sum` or `count`, or the bucket `month_of_year` with a filter that keeps one year.
- `avg` or `ratio` with `month_of_year` and no filter that keeps one year.
- An `order` with `month_of_year` or `day_of_week`. These buckets have their own order.
- A filter value for a datetime column that is not written `YYYY-MM-DDTHH:MM:SS`.

See the [query reference](reference/query.md).

## A grouped read shows "partial" with `group_cap`

The store gave only some of its groups, or the limit of the read cut the folded groups of `month_of_year` or `day_of_week`. Raise the limit of the read. A `limit` in the query is a top N and stays complete.

## The agent has no dashboard tools in Claude

The chat trait gives an MCP client no tools. Use the capability "Dashboards for MCP clients". If a credential already had a list of capabilities, add this one. See [agent and MCP tools](guides/agent-and-mcp.md).

## An MCP client builds a page but cannot read or change it

The credential has a scope. A new page is outside the scope. Make a credential with an empty scope.

## The agent reports `polish_unavailable`

The model of `polisher_model` or `reviewer_model` is missing, or it lacks a needed ability. The agent names the setting, its value and what to change. See [polish](guides/polish.md).

## The Share or Delete button is missing

The header shows the buttons only when the viewer may use them. A reader sees neither. Delete needs READ and DELETE on the page component.

## A page link from the agent does not open in the navigation

`nav_base` and `kickside.dashboards:page_link_base` differ. Set both to the same value.

## `WriteSummaryLine` fails

The answer has a code. `denied`: the caller cannot read the page or replace the row. `tile_failed`: a selected tile has no current data. `agent_timeout` or `agent_failed`: the writer was too slow or gave no usable sentence. `line_refused`: the sentence broke a rule, and `error.details.rule` names it. `newer_line_exists`: a newer call already changed the row. Call the tool again. The old line stays when a call fails. See [a summary line written by an agent](guides/summary-line.md).

## Polish does not use a server browser

The status of polish gives a code and a sentence. `not_installed`: install `wippy/browser`. `off`: turn on Chromium, Firefox or WebKit. `not_configured`: add the address of the app to the allowed pages, check `PUBLIC_API_URL` and the daily limit. `daily_limit`: the runs of the day are used up. `only_on_request`: the page changed after its first version, so the user starts polish. Polish then uses the window of the user. See [polish](guides/polish.md).

## Page links from the agent tools are paths without a host

`PUBLIC_API_URL` is empty or is not an address that starts with `http://` or `https://`. Set it to the public address of the app.

## The dashboards menu is empty for everyone

The request for the readable page components failed, so the menu shows no dashboard pages. Check the logs of the app for the failed request to Kickside.

## The list of a `readable` source fails with `contract_unavailable`

The contract `kickside.data:readable` is missing. Install a module that binds it, such as Storage.
