<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Quick start for a host app

The steps below add `kickside/dashboards` to a Wippy app and publish its first page. They assume an app with the usual ids: a database `the host database (`target_db`)`, an API router `the host API router (`api_router`)`, an HTTP server `the host HTTP server (`ui_server`)`, a process host `the host process host (`process_host`)` and a group of users `the host user scope (`user_security_scope`)`. When your app uses other ids, set the requirements that the README lists.

## 1. Add the dependencies

Add the module to the registry of the host app:

```yaml
- name: dashboards
  kind: ns.dependency
  component: kickside/dashboards
  version: ">=0.1.0"
```

The chart, text and ECharts tiles draw with `wippy-swiss/chartjs`, `wippy-swiss/markdown` and `wippy-swiss/echarts`. Each of them serves its own files through a requirement named `server`, which has no default. Declare each one in the host app and bind `server` to your HTTP server:

```yaml
- name: chartjs
  kind: ns.dependency
  component: wippy-swiss/chartjs
  version: ">=0.2.0"
  parameters:
    - name: server
      value: the host HTTP server (`ui_server`)
```

Declare `wippy-swiss/markdown` (`>=0.3.0`) and `wippy-swiss/echarts` (`>=0.3.0`) in the same way. Without the binding for chartjs, the app stops at the start with `wippy-swiss.chartjs:static: server not found`. The ECharts block is needed also when the agent does not use `chart.echarts`, because the module depends on it.

Run `wippy update kickside/dashboards`, so that `wippy.lock` pins the versions.

## 2. Bind the database

The module stores its pages in the database of `kickside.dashboards:target_db` and runs its migrations there. The default is `the host database (`target_db`)`. To use another database, set the parameter on the dependency:

```yaml
parameters:
  - name: kickside.dashboards:target_db
    value: app:dashboard_db
```

For SQLite, the entry is a `db.sql.sqlite` entry, for example:

```yaml
- name: dashboard_db
  kind: db.sql.sqlite
  file: .kickside/dashboards.db
  foreign_keys: true
```

For PostgreSQL, bind the same requirement to a `db.sql.postgres` entry. Keep the login out of committed files. Give the entry a pool that keeps idle connections, because Wippy keeps none by default, and a busy page can then open a new connection for each read:

```yaml
pool:
  max_open: 25
  max_idle: 5
```

## 3. Check the Web Host

The tiles import PrimeVue, so the import map of the Web Host must map it. Web Host `1.0.69` and `1.0.71` have the mapping, and `1.0.57` does not. The `artifact` tile also needs a facade that serves `/api/public/pages`. When a tile or an artifact does not load, check the import map and that address first.

## 4. Give the rights

- A person who opens a page needs `view` on it. The default page access uses the permission `view` on `page:<entry id>`.
- A person or a function that publishes pages, or previews a data point, needs `dashboards.publish` on `kickside.dashboards:pages`. Lua code that publishes also needs `process.send` to the page service.
- Live updates need `process.send`, `process.listen` and `process.registry.lookup` in the scope of the people who view pages.

To decide per page who may create, view, edit and remove it, bind your own implementation of the contract `kickside.dashboards:page_access` through `kickside.dashboards:page_access_binding`. The [page access contract](../contracts/access-host.md) describes it.

## 5. Add the modules for the agent and polish

The agent trait needs `wippy/agent` in the host app. Polish uses `wippy/llm` for the design review and `wippy/dataflow` for its rounds. Both are dependencies of the module. `wippy/dataflow` also installs `wippy/agent` and `wippy/session`.

Dataflow and Session use `the host database (`target_db`)` and `the host process host (`process_host`)` by default. When your app uses other entries, bind `userspace.dataflow:target_db`, `userspace.dataflow:process_host`, `wippy.session:database_resource` and `wippy.session:default_host`, and bind `wippy.session:env_storage` to the environment store of the host. On PostgreSQL, create the table `app_users` of the host, with a primary or unique key on `user_id` of type `TEXT`, before the Session migrations run.

To run polish without a person who keeps the page open, bind a browser on the server. The [polish guide](polish.md) explains it.

## 6. Publish a first page

Start the app, sign in as a person with `dashboards.publish`, and send a page spec to `POST /api/v1/dashboards/pages`. The [guide to building a page by hand](build-a-page.md) has a complete example. The answer gives the route of the page. Open the route in the app to see the page.

## Work on the module from a host app

To try a local checkout of the module in a host app, add a replacement in the gitignored `.wippy.workspace.yaml` of the host:

```yaml
version: "1.0"
profiles:
  workspace:
    workspace:
      replacements:
        kickside/dashboards: ../dashboards
```

Start the host with its normal configuration and add `--config .wippy.workspace.yaml --profile workspace`. When the host has a `.wippy.yaml`, pass it first with `--config .wippy.yaml`, because an explicit `--config` turns off the automatic loading of that file.
