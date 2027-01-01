<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Changelog

## [0.1.5](https://github.com/kicksideai/components/compare/dashboards-v0.1.4...dashboards-v0.1.5) (2027-01-01)


### Bug Fixes

* **dashboards:** the data of finished polish runs is deleted ([#761](https://github.com/kicksideai/components/issues/761)) ([9753994](https://github.com/kicksideai/components/commit/9753994f2642191fcc8e90c7e5215b91da3cdc63))

## [0.1.4](https://github.com/kicksideai/components/compare/dashboards-v0.1.3...dashboards-v0.1.4) (2026-12-28)


### Bug Fixes

* resolve static UI audit defects with unit regression tests ([#739](https://github.com/kicksideai/components/issues/739)) ([deabfcb](https://github.com/kicksideai/components/commit/deabfcb1182dd59e095b48c7fe8f161e8863f7bf))

## [0.1.3](https://github.com/kicksideai/components/compare/dashboards-v0.1.2...dashboards-v0.1.3) (2026-12-26)


### Bug Fixes

* **sso,dashboards,research:** harden origin/redirect validation, restorer policy, and 5xx error responses ([#733](https://github.com/kicksideai/components/issues/733)) ([84d4d8f](https://github.com/kicksideai/components/commit/84d4d8f61ad787923ead58d43d3638038a520f1e))

## [0.1.2](https://github.com/kicksideai/components/compare/dashboards-v0.1.1...dashboards-v0.1.2) (2026-12-25)


### Bug Fixes

* **dashboards:** cluster registry scopes, live-service scaling, workflow push, retention & Shadow DOM tokens ([#724](https://github.com/kicksideai/components/issues/724)) ([527bc27](https://github.com/kicksideai/components/commit/527bc27608e06b51db6d7ae3e77807939c13c06e))

## [0.1.1](https://github.com/kicksideai/components/compare/dashboards-v0.1.0...dashboards-v0.1.1) (2026-12-25)


### Bug Fixes

* **dashboards:** harden member security policies, add MCP scopes/presets/CRUD tools, and expand core tests ([#717](https://github.com/kicksideai/components/issues/717)) ([092b818](https://github.com/kicksideai/components/commit/092b818ee771ae7c50a3d45537e934ae54551e58))

## 0.1.0

- Initial unified `kickside/dashboards` release consolidating the dashboard engine, data sources, mappers, tiles, AI summary line, polish workflow, and KickSide component ownership/sharing into a single native KickSide module.
- Native `kickside.data:readable` integration (`kickside.dashboards.data:readable`) working out-of-the-box with published KickSide Workflows (`kickside.workflows.data:readable`) and any other `kickside.data:readable` provider.
- Neutral `StoreRows` (`kickside.dashboards.data:store_rows`) backed by `kickside.data:definable` and `kickside.data:loadable` without coupling to any specific storage module.
- Includes `project_series` forecasting mapper, `top_n` by name, float-sum precision fix, target search, auto-polish UX, and optional `wippy/browser` server-browser polish.
