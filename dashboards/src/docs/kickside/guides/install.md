<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Install in a Kickside app

This guide shows how to add the plugin to a Kickside app, which versions it needs, and which parameters a host can set.

## Install from the setup wizard

The Kickside setup wizard lists modules of the type `plugin`. This module has that type from version 0.0.5. Select `kickside/dashboards` in the wizard. The wizard adds the module to the app.

## Install with dependency entries

Add these entries to a registry file of the app, for example in the namespace `app.deps`:

```yaml
version: "1.0"
namespace: app.deps

entries:
  - name: wippy_dashboards
    kind: ns.dependency
    meta: {}
    component: kickside/dashboards
    version: ">=0.1.0"
    parameters:
      - name: kickside.dashboards:page_link_base
        value: /dashboards
      - name: kickside.dashboards:echarts_tiles
        value: true

  - name: kickside_dashboards
    kind: ns.dependency
    meta: {}
    component: kickside/dashboards
    version: ">=0.0.6"
    parameters:
      - name: kickside.dashboards.server_browser:target_db
        value: the host database (`target_db`)
      - name: kickside.dashboards:nav_base
        value: /dashboards
      - name: kickside.dashboards:ui_server
        value: the host HTTP server (`ui_server`)
      - name: kickside.dashboards:process_host
        value: the host process host (`process_host`)

  - name: spiralscout_storage
    kind: ns.dependency
    meta: {}
    component: any module implementing `kickside.data:readable` (such as `kickside/workflows`) or `kickside.data:definable`/`loadable`
    version: ">=0.1.4"
    parameters:
      - name: kickside.dashboards:user_security_scope
        value: the host user scope (`user_security_scope`)
      - name: kickside.dashboards:user_security_scope
        value: the host user scope (`user_security_scope`)
      - name: kickside.dashboards:user_security_scope
        value: kickside.security.groups:admins

  - name: wippy_swiss_markdown
    kind: ns.dependency
    meta: {}
    component: wippy-swiss/markdown
    version: ">=0.2.0"
    parameters:
      - name: server
        value: the host HTTP server (`ui_server`)

  - name: wippy_swiss_chartjs
    kind: ns.dependency
    meta: {}
    component: wippy-swiss/chartjs
    version: ">=0.2.0"
    parameters:
      - name: server
        value: the host HTTP server (`ui_server`)

  - name: wippy_swiss_echarts
    kind: ns.dependency
    meta: {}
    component: wippy-swiss/echarts
    version: ">=0.3.0"
    parameters:
      - name: server
        value: the host HTTP server (`ui_server`)
```

If Storage is already installed, change only its version. Then run `wippy update` in the app, so that `wippy.lock` pins the versions.

The plugin also declares `kickside/dashboards` (0.0.2 or later), `kickside/contract`, `kickside/component` and `kickside/ui`. Kickside already has the last three. The module `wippy/browser` is optional and is not declared. See [polish](polish.md).

## Parameters of the plugin

The [parameter reference](../reference/parameters.md) lists every parameter with its default. In short:

- `ui_server` is the HTTP server for the built page files. It defaults to `the host HTTP server (`ui_server`)`.
- `process_host` runs the navigation watcher. It defaults to `the host process host (`process_host`)`.
- `nav_base` is the path prefix of the pages. It defaults to `/dashboards`. Keep it equal to the core parameter `kickside.dashboards:page_link_base`, so that the page links of the agent open in the Kickside navigation. The plugin sets `page_link_base` to `/dashboards` by itself, and the value of the host wins.
- `api_router` defaults to `the host API router (`api_router`)`.
- `kickside.dashboards.server_browser:target_db` defaults to `the host database (`target_db`)`, the database of a Kickside app. The table `dashboard_browser_runs` in this database counts the server browser runs of a day. Set another value only when the count must be in another database.
- The environment variable `PUBLIC_API_URL` holds the public address of the app. The page links of the agent tools start with it, and the server browser opens it.
- `kickside.dashboards:echarts_tiles: true` shows the `chart.echarts` tile to the agent.

## Roles

- **Members.** The plugin gives its member rights to the group in `kickside.dashboards.security:user_security_scope`. The default is `kickside.security.groups:members`, the default group of new Kickside users. Change it only when the app uses another member group. A member creates dashboards, and shares and deletes their own dashboards.
- **Administrators.** Kickside administrators (`kickside.security.groups:admins`) can claim pages made before the access contract. They do not see the private dashboards of members.
- **Data rights.** Every tile reads its data as the viewer. A viewer of a Storage tile needs READ on the Storage table. A viewer of a Database Explorer tile needs access to the saved query and to its database connection.

With these versions, the tile sources work for the roles like this:

| Tile source | Administrator | Member |
| --- | --- | --- |
| `readable` source on a Storage table | Rows | Rows, with READ on the table |
| `saved_query` source (Database Explorer) | Rows | Rows, when the member has access to the saved query and its connection |

## Check the install

1. Start the app and sign in as an administrator.
2. Give an agent the trait `kickside.dashboards.agent:dashboards`.
3. Follow [your first dashboard](first-dashboard.md). The page must show in the group "Dashboards" of the navigation.

If something fails, see [troubleshooting](../troubleshooting.md).
