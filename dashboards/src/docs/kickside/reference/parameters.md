<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Parameters

All parameters of the plugin are requirements with defaults. Set a dependency parameter to change one.

## Plugin parameters

| Parameter | Default | What it sets |
| --- | --- | --- |
| `kickside.dashboards:nav_base` | `/dashboards` | The path prefix of the dashboard pages. Keep it equal to `kickside.dashboards:page_link_base`. |
| `kickside.dashboards:ui_server` | `the host HTTP server (`ui_server`)` | The HTTP server for the built page files. |
| `kickside.dashboards:process_host` | `the host process host (`process_host`)` | The process host for the navigation watcher. |
| `kickside.dashboards:api_router` | `the host API router (`api_router`)` | The authenticated API router, mounted at `/api/v1`, for the page header endpoints (actions, Share, Delete). |
| `kickside.dashboards.security:user_security_scope` | `kickside.security.groups:members` | The group that receives the member rights of the plugin. |
| `kickside.dashboards.server_browser:target_db` | `the host database (`target_db`)` | The database for the daily count of server browser runs. |
| `kickside.dashboards.server_browser:user_security_scope` | `kickside.security.groups:members` | The group whose members can call the page opener of the plugin. |
| `kickside.dashboards.line:line_model_policy` | a policy that `WriteSummaryLine` already has | Set it only when the model connection of the summary writer needs one more policy. |

## Parameters of the core that the plugin sets

| Parameter | Value | Why |
| --- | --- | --- |
| `kickside.dashboards:page_link_base` | `/dashboards` | Agent links open in the Kickside navigation. A value of the host wins. |
| `kickside.dashboards:page_routes` | `false` | The Kickside shell handles the dashboard addresses. |
| `kickside.dashboards:page_access_binding` | `kickside.dashboards:page_access_kickside` | Each page belongs to its creator until the creator shares it. |
| `kickside.dashboards:page_opener_binding` | `kickside.dashboards.server_browser:binding` | Polish opens the page in a browser on the server. |
| `kickside.dashboards:public_origin_env` | `PUBLIC_API_URL` | The page links of the agent tools start with the address in this environment variable. |

## Parameters of the core that a host may set

| Parameter | What it sets |
| --- | --- |
| `kickside.dashboards:echarts_tiles` | `true` shows the `chart.echarts` tile to the agent. |
| `kickside.dashboards:polish_mode`, `polisher_model`, `reviewer_model` | Polish. See [polish](../guides/polish.md). |

## Setting and environment variable

- The setting `daily_limit` in the namespace `kickside.dashboards.server_browser` ("Server browser runs for each day", category Dashboards) is a global setting. It is a whole number from 1 to 100, and the default is 5.
- The environment variable `PUBLIC_API_URL` holds the public address of the app. It starts with `http://` or `https://`, and has a host name, an optional port and no path.

## Modules that need the HTTP server

The modules `wippy-swiss/markdown`, `wippy-swiss/chartjs` and `wippy-swiss/echarts` take a `server` parameter. Set it to the id of the HTTP server of the app, for example `the host HTTP server (`ui_server`)`.

## Storage parameters in a Kickside app

The values in the [install guide](../guides/install.md) are the ones that Data Explorer sets when it installs Storage:

- `kickside.dashboards:user_security_scope`: `the host user scope (`user_security_scope`)`
- `kickside.dashboards:user_security_scope`: `the host user scope (`user_security_scope`)`
- `kickside.dashboards:user_security_scope`: `kickside.security.groups:members`
