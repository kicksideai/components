# Changelog

## [0.1.35](https://github.com/kicksideai/components/compare/research-v0.1.34...research-v0.1.35) (2026-12-28)


### Bug Fixes

* resolve static UI audit defects with unit regression tests ([#739](https://github.com/kicksideai/components/issues/739)) ([deabfcb](https://github.com/kicksideai/components/commit/deabfcb1182dd59e095b48c7fe8f161e8863f7bf))

## [0.1.34](https://github.com/kicksideai/components/compare/research-v0.1.33...research-v0.1.34) (2026-12-26)


### Bug Fixes

* **sso,dashboards,research:** harden origin/redirect validation, restorer policy, and 5xx error responses ([#733](https://github.com/kicksideai/components/issues/733)) ([84d4d8f](https://github.com/kicksideai/components/commit/84d4d8f61ad787923ead58d43d3638038a520f1e))

## [0.1.33](https://github.com/kicksideai/components/compare/research-v0.1.32...research-v0.1.33) (2026-12-25)


### Bug Fixes

* **sso,dashboard,research,agent-onboarding:** structured errors, Luau typing, and host requirement defaults ([#729](https://github.com/kicksideai/components/issues/729)) ([1f0fd01](https://github.com/kicksideai/components/commit/1f0fd016ab0e2655a869d6ccdedab822223ebe92))

## [0.1.32](https://github.com/kicksideai/components/compare/research-v0.1.31...research-v0.1.32) (2026-12-24)


### Features

* **research:** ask before deep research tools run ([#641](https://github.com/kicksideai/components/issues/641)) ([f5ea82d](https://github.com/kicksideai/components/commit/f5ea82d52f201c2c5fecd5dc33dd5b1c1b48f293))


### Bug Fixes

* **ui:** severity text reads in both themes ([#652](https://github.com/kicksideai/components/issues/652)) ([2e9d362](https://github.com/kicksideai/components/commit/2e9d362cc3eb2ca957c2bd2fb246be42b97bd281))

## [0.1.31](https://github.com/kicksideai/components/compare/research-v0.1.30...research-v0.1.31) (2026-12-22)


### Bug Fixes

* **research:** the projection worker answers with the original error ([#673](https://github.com/kicksideai/components/issues/673)) ([60a023a](https://github.com/kicksideai/components/commit/60a023a241fa21b279f43ae576635b19a632091a))

## [0.1.30](https://github.com/kicksideai/components/compare/research-v0.1.29...research-v0.1.30) (2026-12-21)


### Bug Fixes

* **research:** the dark primary button takes the theme's primary ink ([#648](https://github.com/kicksideai/components/issues/648)) ([d7d54c6](https://github.com/kicksideai/components/commit/d7d54c6b265fe01e114dce939ce6563b2121af52))
* **research:** the page header and the empty state come from the ui-kit ([#656](https://github.com/kicksideai/components/issues/656)) ([3d4d0d2](https://github.com/kicksideai/components/commit/3d4d0d22f0e8e27c70bb6b3ff859a24b80d186fd))

## [0.1.29](https://github.com/kicksideai/components/compare/research-v0.1.28...research-v0.1.29) (2026-12-08)


### Bug Fixes

* migrate projection callers to coverage tokens ([#585](https://github.com/kicksideai/components/issues/585)) ([60df1aa](https://github.com/kicksideai/components/commit/60df1aac4a4d77e370c8f01da33afee15ba0e19c))

## [0.1.28](https://github.com/kicksideai/components/compare/research-v0.1.27...research-v0.1.28) (2026-11-19)


### Bug Fixes

* **ui:** adopt SDK 0.0.70 lifecycle helpers ([#143](https://github.com/kicksideai/components/issues/143)) ([7f09eb7](https://github.com/kicksideai/components/commit/7f09eb72ad77984c00cfeb3b161f467b4d14775b))

## [0.1.27](https://github.com/kicksideai/components/compare/research-v0.1.26...research-v0.1.27) (2026-11-17)


### Bug Fixes

* preserve web component host contracts and eager bundles ([#36](https://github.com/kicksideai/components/issues/36)) ([4384075](https://github.com/kicksideai/components/commit/43840756fd53380d09c80f1743f95b786fd3a5f7))
* run on wippy 0.3.64a with linear whitespace trims ([#120](https://github.com/kicksideai/components/issues/120)) ([edc935d](https://github.com/kicksideai/components/commit/edc935d50078c907bd9d623d8cfb5b4abd8b31fe))

## [0.1.26](https://github.com/kicksideai/components/compare/research-v0.1.25...research-v0.1.26) (2026-11-15)


### Bug Fixes

* **research:** name the arm when resuming a parked block ([#108](https://github.com/kicksideai/components/issues/108)) ([08dc8c4](https://github.com/kicksideai/components/commit/08dc8c4718c0e3da85f45ee186cd45a8a46a422c))

## [0.1.25](https://github.com/kicksideai/components/compare/research-v0.1.24...research-v0.1.25) (2026-11-10)


### Bug Fixes

* rebuild packages without baked default bindings ([#45](https://github.com/kicksideai/components/issues/45)) ([69e523b](https://github.com/kicksideai/components/commit/69e523b5870cc7abda558fc6d0a3a04f1c391310))

## [0.1.24](https://github.com/kicksideai/components/compare/research-v0.1.23...research-v0.1.24) (2026-11-09)


### Bug Fixes

* **research:** delete signal correlations with their component ([#41](https://github.com/kicksideai/components/issues/41)) ([10296a1](https://github.com/kicksideai/components/commit/10296a1a36ff3b121e1a830decc164444db9f045))

## 0.1.23 (2026-10-17)

- Declare registry entry requirements with value_kind and default bindings.

## 0.1.22 (2026-10-16)

- Accept the research topic at the tool schema boundary and validate structured reports.

## 0.1.18 (2026-10-08)

- fix: preserve native result bounds and refresh selected model limits (f048bdd)
- fix: bound agent tool results and derive model checkpoint budgets (b825aa4)
- chore: refresh locks to latest published dependencies (362c931)
- build: rebuild bundles from source (5b84d7a)
- chore: refresh locks to latest published dependencies (bd2c140)
- dashboard, research: typecheck Vue SFCs with vue-tsc and drop retired fontCssUrl host CSS key (11a311d)
- Declare platform Members defaults for module access requirements (6ff6e6b)
- Add selectable module access policies and native scope tests (fe816ae)
- fix(research): resolve the migration dependency without a declaration floor (53fc542)
- test: refresh harnesses to current Hub dependencies (b76e090)
- test: declare local sibling component harness replacements (f9c21b0)
- test: refresh component harness dependencies (0488ae1)
- test(research): reject progress under READ grants (71c03f3)
- test(research): prove shared writer revocation (fa88c5e)
- Honor shared research access and preserve terminal outcomes (4cb4c8c)
- chore(release): synchronize published Hub versions and baseline (3e81f8f)

## 0.1.15

Current published Hub version.
