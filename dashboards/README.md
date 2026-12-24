<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# `kickside/dashboards`

Pure, unified KickSide Dashboards component (`kickside.dashboards`). Consolidates the dashboard engine, data layer (`kickside.dashboards.data`), built-in web component tiles, KickSide component access/navigation shell, AI summary line writer (`kickside.dashboards.line`), optional server-browser visual polish (`kickside.dashboards.server_browser`), and dynamic chat/MCP agent traits (`kickside.dashboards.agent`).

## Architecture

- **`src/`** (`kickside.dashboards`): Page spec compiler (`kickside.dashboard_page`), read/publish/action/live/polish APIs, SQLite/PostgreSQL migrations, KickSide component access (`kickside_access.lua`), share/delete endpoints, and sidebar navigation provider (`nav_provider.lua`).
- **`src/data/`** (`kickside.dashboards.data`):
  - `readable`: native adapter over every `kickside.data:readable` binding visible to the viewer (including published `kickside/workflows` targets `workflow:<id>` and `workflow:<id>.<field>`).
  - `saved_query`: optional Database Explorer saved SQL query source (probed at runtime without a hard dependency).
  - `http/`: public HTTPS JSON source with SSRF guard.
  - `rows/`: universal `rows` data point connecting any `kickside.dashboards:source` to mappers.
  - `mappers/`: `rows_to_frame`, `bucket_by_time`, `sum_by`, `top_n`, `first_row_to_record`, and `project_series` (`kickside.dashboard_frame`).
  - `store_rows.lua`: neutral `StoreRows` tool writing CSV rows through any installed `kickside.data:definable` + `kickside.data:loadable` store.
- **`src/line/`** (`kickside.dashboards.line`): `WriteSummaryLine` tool producing a single grounded AI summary sentence per page.
- **`src/server_browser/`** (`kickside.dashboards.server_browser`): optional server-side browser opener for unattended polish captures when `wippy/browser` is installed.
- **`src/agent/`** (`kickside.dashboards.agent`): dynamic chat trait (`dashboards`) and MCP trait (`dashboards_mcp`) + discovery, preview, build, change, capture, review, and polish tools.
- **`ui/` + `frontend/` → `static/`**: `@kickside/dashboards-ui` page host (`kickside-dashboard-page`), `dashboard-page-view`, `dashboard-layout`, `dash-tiles`, and `@kickside/dashboards-tile-helper`.

## Development

```sh
make -C dashboards build
make -C dashboards typecheck test-ui
make -C dashboards setup lint test KICKSIDE_SOURCE_ROOT=/path/to/kickside
make -C dashboards test-pg KICKSIDE_SOURCE_ROOT=/path/to/kickside
```

`static/` is committed so published `.wapp` bundles include the compiled UI assets without a runtime Node build.
