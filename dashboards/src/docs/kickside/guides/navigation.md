<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Navigation and page header

The plugin shows each dashboard page in the Kickside navigation and draws it inside the Kickside shell.

## The navigation group

The plugin sets `kickside.dashboards:page_routes` to `false`. This turns off the Web Host routes of the core, so the Kickside shell handles the dashboard addresses. An app that also sets `kickside.dashboards:page_routes` must use `false`.

The binding `kickside.dashboards:nav_provider` adds the pages to the navigation. It asks Kickside once for the page components that the viewer can read, and lists a page only when the viewer may open it. When this request fails, the menu shows no dashboard pages. Each item has the page title as its label, the icon and order of the page, and a path made of the `nav_base` value and the route of the page. All pages are in one group:

- key `dashboards`, label "Dashboards", icon `tabler:layout-dashboard`, order 50, not collapsed.

The navigation updates when a page is added, changed or deleted. The plugin watches the registry and sends an empty hint. It sends no page id and no content. Each client reads the navigation again with its own rights. Changes within 100 ms share one hint.

## What the host binds

- `nav_base` defaults to `/dashboards`. A host with another `nav_base` must set `kickside.dashboards:page_link_base` to the same value. The value of the host wins.
- `ui_server` selects the HTTP service for `/kickside-dashboards`.
- `process_host` selects the process host for the registry watcher and for the process that holds a server browser page.

The host also supplies the `kickside/ui` requirements and an implementation of `kickside.contract:realtime`.

## How a page opens

The Kickside shell opens the component `kickside-dashboard-page`. It finds the page in the navigation of the viewer, and shows it with the core component `dashboard-page-view`.

- When no listed page matches the address, the component shows "Page not found or not available."
- When the core refuses or cannot load a listed page, the message of the core component shows under the Kickside header.
- The addresses `<page path>/~inspect-<width>` open the inspect view. When the viewer leaves it, the address drops the inspect part.

## The page header

The plugin draws the header above the board in the Kickside page style: an icon tile, the title, the subtitle and an action group.

- Until the page state is `ready`, the title reads "Dashboard" and Refresh is off.
- Refresh asks the board to read its data again.
- Share and Delete show when the viewer may use them. See [sharing and access](sharing-and-access.md).
- The subtitle shows whole. On a phone, it is cut after four lines, with a More button.

### The status line

Under the title, a status line shows:

- "Live · updated just now", "Live · updated 3 min ago" or "Live · updated 2 h ago" when the page updates by itself. A page that does not update by itself shows "Updated" and the same age.
- The number of tiles that failed, when there is one.

The age counts from the last data. The line has a title with the exact time in 24-hour form. A screen reader hears a change only when the live state or the number of failed tiles changes.

## Style

The board draws in the same document as the plugin component, with no extra frame. The plugin follows the Kickside tokens, so a token change in Kickside reaches the dashboard without a new plugin version. The Kickside app must declare the `--kx-*` tokens on its root.
