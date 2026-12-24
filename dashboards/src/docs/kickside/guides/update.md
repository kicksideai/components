<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Update from 0.0.5

This page tells you what changes when an app goes from version 0.0.5 of the plugin to version 0.0.6, and what an app must check from earlier versions.

## From 0.0.5 to 0.0.6

Version 0.0.5 only declared the module type `plugin` in `wippy.yaml`, so that the Kickside setup wizard lists the module. Its code is the same as in 0.0.4.

Version 0.0.6 adds polish in a server browser, the tool `WriteSummaryLine`, tools for a sheet in the MCP trait, complete page links and a faster navigation menu. It adds one migration and one host parameter. The parameter defaults to `the host database (`target_db`)`, so an update needs no new configuration.

Run `wippy update kickside/dashboards` in the app, so that `wippy.lock` pins the new version.

### Check before you update

- **Core version.** The plugin needs `kickside/dashboards` 0.1.0 or later. Update the core first. The plugin uses seven core entries that 0.0.13 does not have: `kickside.dashboards:page_opener`, `page_opener_binding`, `polish_page_automatic`, `polish_page_read`, `polish_page_show`, `polish_page_stop` and `public_origin_env`.
- **Adapter version.** The plugin needs `kickside/dashboards` 0.0.2 or later. It adds the mapper `project_series`, which the instructions of the MCP trait use.
- **New host parameter `target_db`.** `kickside.dashboards.server_browser:target_db` names the database for the daily count of server browser runs. It defaults to `the host database (`target_db`)`. Set it only when the count must be in another database.
- **Migration.** The migration `kickside.dashboards.server_browser:runs` creates the table `dashboard_browser_runs` and the index `dashboard_browser_day` in that database. It works on SQLite and PostgreSQL. Its down step drops the table.
- **The server browser has no switch of its own.** When `wippy/browser` is installed and Chromium, Firefox or WebKit is on, polish opens the page in that browser. Each run uses model tokens and sends pictures of the page to the model provider. By default, at most 5 runs start each day, for all users together. To keep polish in the window of the user, keep these three browsers off, or do not install `wippy/browser`. See [polish](polish.md).
- **Automatic polish.** With the core setting `polish_mode` at its default `auto`, polish starts by itself after an agent publishes a page. Automatic polish uses the server browser only for the first version of a page. Each such run counts toward the daily limit.
- **Page links.** The plugin sets the core parameter `kickside.dashboards:public_origin_env` to `PUBLIC_API_URL`. When this variable holds an address that starts with `http://` or `https://`, the page links of the agent tools are complete addresses. Otherwise they stay paths that start with `/dashboards`.
- **`wippy/browser` is optional.** The plugin does not declare it. It names `wippy/browser` 0.0.1 or later.
- **`StoreRows` comes from Storage.** The MCP server leaves out a tool that does not exist, so an MCP client sees `StoreRows` only with a Storage version that has it.
- **List of the `readable` source.** When the contract `kickside.data:readable` is missing, the list fails with the code `contract_unavailable`. Before, it gave an empty list. When one binding gives no list, the field `unavailable` names it, and the tables of the other bindings still show.
- **Process host.** `kickside.dashboards:process_host` now also runs the process that holds a server browser page and its sign-in.
- **Dashboards menu.** The menu asks Kickside once for the page components that the viewer can read. When this request fails, the menu shows no dashboard pages.

### What is new

- Polish in a server browser. See [polish](polish.md).
- `WriteSummaryLine`. See [a summary line written by an agent](summary-line.md).
- MCP trait: `StoreRows` and `WriteSummaryLine`, instructions for sheets, a monthly projection and a polish sentence that follows `polish_mode`. See [agent and MCP tools](agent-and-mcp.md).
- A `readable` query may group by `{ "field": "<column>" }` with no bucket, or by `{ "field": "<column>", "of": "<table>" }` for a column of a joined table. See the [query reference](../reference/query.md).
- Members can use the four endpoints of the polish overlay of the core.

## What 0.0.4 changed

An app that updates from 0.0.3 or earlier gets these changes. They are in 0.0.5 and 0.0.6 too.

- The plugin reads data through the adapter point `kickside.dashboards.data:rows` and the sources `readable` and `saved_query`. It requires `kickside/dashboards` 0.0.11 or later and `kickside/dashboards` 0.0.1 or later.
- The points `dataset` and `block`, the mapper `kickside.dashboards:dataset_frame` and the Block tools are removed.
- A page that uses `dataset` or `block` does not open. See below.
- The `readable` source reads relative dates, filters on a measure, the measure `ratio`, plain rows, and the buckets `month_of_year` and `day_of_week`. See the [query reference](../reference/query.md).
- The status line of the page header shows whether the page is live and the age of its data.

A host that still passes `readable_binding` or `allowed_blocks` keeps working. The plugin no longer declares them and ignores the values. Remove them when you next change the host.

## Pages made with the `dataset` or `block` point

A page that has a tile on the point `kickside.dashboards:dataset` or `kickside.dashboards:block` does not open after the update. A tile that uses the mapper `kickside.dashboards:dataset_frame` has no mapper and shows an error.

- **What the viewer sees.** The whole page shows the title "This page must be built again" and the text "It uses a part that is no longer installed. Ask the person who made the page, or an administrator, to build it again." A person who may edit the page also sees "Missing: <name>." at the end of the text. No tile shows, also not the tiles that use `rows`. The page stays in the Dashboards menu under its old name. The page request answers HTTP 500 with the code `page_broken`.
- **Publish.** Publishing the same page again fails with HTTP 400 and the code `undeclared_point`. The answer names one data point at a time. The page cannot be published until no data point uses `dataset` or `block`.
- **Delete.** Delete works.

To find these pages, open each page in the Dashboards menu after the update. The owner of the page, or an administrator, can delete it.

To replace a page:

1. Write down the title, the route and what each tile showed. Take the table or saved query from the old tile.
2. Delete the old page. A new page with the same title or route is refused while the old page exists.
3. Build the page again in the Kickside chat, with an agent that has the trait `kickside.dashboards.agent:dashboards`, or with a page spec. Name the table. Each data point uses the `kickside.dashboards.data:rows` point:
   - A `dataset` point becomes the source `kickside.dashboards.data:readable`, with the target `{ "reader": "kickside.data:readable.readable:reader", "target": "workflow:<id>" }`. Put `group_by`, `measures` and `order` in `query`.
   - A `block` point on the Storage Block `query_data` becomes the same `readable` source.
   - A `block` point on the Database Explorer Block `run_saved_query` becomes the source `kickside.dashboards.data:saved_query`.
4. Share the new page again. A new page is private to its creator.

## Check after the update

1. Open the Dashboards group and each page.
2. Check that Storage is 0.1.4 or later, if members read Storage tables.
3. Check that an MCP credential has the capability "Dashboards for MCP clients", if a client builds pages. A credential that already has a list of capabilities does not get it by itself.
