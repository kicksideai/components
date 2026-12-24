<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Quick start

This guide adds the data adapter to an app, so that a dashboard page can read sources.

## Before you start

The app needs `kickside/dashboards` 0.0.11 or newer. The adapter brings it as a dependency.

## 1. Add the dependency

Add this entry to an `_index.yaml` of your app. The adapter takes no parameters.

```yaml
- name: dep.kickside.dashboards
  kind: ns.dependency
  component: kickside/dashboards
  version: ">=0.0.2"
```

Then update the lock file of the app.

## 2. Give the policies to your users

The adapter grants nothing to a user. Add these policies to the security scope of the users who may use it:

- `kickside.dashboards.data:reader`: lets a user read sources through the point `rows`, run the mappers and use the tools.
- `kickside.dashboards.data:http_fetch`: lets a user read public web addresses with the source `http`. Give it only to users who may fetch from the web.

See [host policies](../reference/host-policies.md) for what each policy allows.

## 3. Grant the source functions

Each data module grants its own source functions to its own users. The adapter grants none of them. If a user can open a page but sees no rows, a source function is not granted to that user.

## 4. Use the point on a page

A page uses the point `kickside.dashboards.data:rows` with these arguments:

```json
{
  "source": "app.notes:board",
  "target": "launch",
  "limit": 20
}
```

- `source`: the id of a source entry.
- `target`: a target that the source accepts.
- `limit`: the highest number of rows to read. This argument is optional.

See [read options](../reference/read-options.md) for the full list.

## 5. Optional: give the tools to an agent

To let an agent find sources and test them, add the adapter trait to the trait of your agent host. See [use the agent tools](agent-tools.md).

## Next steps

- [Ship a source](ship-a-source.md) to give your own data to pages.
- [Show web data](web-data.md) to read a public JSON address with no code.
