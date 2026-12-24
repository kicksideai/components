<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Your first dashboard

This guide builds one page from a Storage table and checks the numbers.

## Load the sample data

Load the rows below into a Storage table `demo_sales`, with a source that keeps its data in Storage, for example a Google Sheets import through `kickside/google`. Check that the field `ordered_on` has the type `date`, because a grouping by month needs a `date` or `datetime` field. The fields `revenue` and `orders` are numbers.

| ordered_on | revenue | orders |
| --- | --- | --- |
| 2026-01-10 | 1200 | 3 |
| 2026-01-24 | 800 | 2 |
| 2026-02-07 | 1500 | 4 |
| 2026-02-21 | 700 | 2 |
| 2026-03-05 | 2000 | 5 |
| 2026-03-19 | 1000 | 2 |

## Build the page

Give an agent the trait `kickside.dashboards.agent:dashboards`. As an administrator, ask it:

> Build a dashboard page from the Storage table demo_sales. Show revenue by month as a bar chart, orders by month as a line chart, and a KPI with total revenue. Publish it.

## Check the result

- The page shows in the group "Dashboards" of the navigation, for its creator only. The header shows the title, Refresh, Share and Delete.
- The revenue chart shows 2000 for 2026-01, 2200 for 2026-02 and 3000 for 2026-03. The orders chart shows 5, 6 and 7. The KPI shows 7200.
- A member without a share does not see the page in the navigation. A direct link shows the Kickside screen "Surface not available", the same screen as for an address that does not exist.
- After a share for reading, the member sees the page without Share and Delete. The tiles show the rows when the member has READ on the table.

## Try the Database Explorer path

Build a page from a Database Explorer saved query. Share the page, the saved query and the connection with the member. A share of the page alone does not give the member the data.

## Next steps

- Write your own query: [query reference](../reference/query.md).
- Let other people see the page: [sharing and access](sharing-and-access.md).
- Use a client such as Claude: [agent and MCP tools](agent-and-mcp.md).
