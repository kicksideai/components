<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# Dashboards

Build interactive, live-updating dashboard pages inside KickSide from any readable dataset, published Workflow, saved database query, or HTTPS JSON endpoint.

- **Works out of the box with KickSide Workflows and readable data.** Any module implementing `kickside.data:readable` — including published `kickside/workflows` (`workflow:<id>` and `workflow:<id>.<field>`), tables, and connectors — feeds KPI, stats, chart, ECharts, table, select, and Markdown text tiles directly as the signed-in viewer.
- **Dynamic agent & MCP configuration.** Enable the `kickside.dashboards.agent:dashboards` trait in KickSide chat or `kickside.dashboards.agent:dashboards_mcp` over MCP so agents can discover sources, preview mappings, publish dashboards, write an AI summary line, and polish visual layouts automatically.
- **Built-in projections, rankings & live updates.** Includes `rows_to_frame`, `bucket_by_time`, `sum_by`, `top_n`, `first_row_to_record`, and `project_series` (average or linear trend projections with actual / so far / projected series), plus version polling, refresh intervals, and real-time change notices.
- **Component ownership & sharing.** Every dashboard page is registered as a KickSide component (`kickside.dashboards:dashboard`). Pages start private to their creator and are shared or deleted directly from the page header using KickSide's standard Share and Delete dialogs.

## Install

1. Open **System → Modules** in KickSide and install `kickside/dashboards`.
2. Bind the host requirements (`target_db`, `api_router`, `ui_server`, `process_host`, `user_security_scope`).
3. Optional: install `kickside/db-explorer` for saved SQL queries, any module implementing `kickside.data:definable` + `kickside.data:loadable` for CSV/table storage (`StoreRows`) and AI summary lines (`WriteSummaryLine`), and `wippy/browser` for server-side visual polish captures.

## First steps

1. Enable the **Dashboards** trait (`kickside.dashboards.agent:dashboards`) on a chat agent, or **Dashboards for MCP clients** (`kickside.dashboards.agent:dashboards_mcp`) for external MCP clients.
2. Ask the agent to build a dashboard from any published Workflow (e.g. a scheduled AQA or operations monitor), readable dataset, saved query, or CSV.
3. Open your new page under **Dashboards** in the sidebar. Use **Share** in the page header to grant teammates access (sharing a page does not share its underlying data sources — share those separately).

## More

- [Overview & guides](docs/overview.md) · [Contracts](docs/contracts/README.md) · [Developing this module](https://github.com/kicksideai/components/blob/main/dashboards/README.md)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/dashboards/LICENSE) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
