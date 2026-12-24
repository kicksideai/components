<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Host policies

The adapter grants nothing to any user. The host app decides who may use it and adds the policies to the security scope of those users.

## kickside.dashboards.data:reader

Allows:

- `registry.get` and `registry.find` in the namespace of the adapter, so that the adapter finds sources;
- calls to the functions of the point `rows`, to the six mappers (including `project_series_func`) and to the tools.

It does not allow calls to the functions of a data module. Each data module grants calls to its own source functions.

## kickside.dashboards.data:http_fetch

Allows calls to the functions `http_read` and `http_describe`, which read the source `http`. Add it only for users who may fetch from the web. The internal fetch function has its own function policy, which allows HTTPS addresses only and denies private addresses.

## The trait of the tools

The trait `kickside.dashboards.data:trait` has static content and `meta.public: false`. A host adds it to its own trait. See [use the agent tools](../guides/agent-tools.md).
