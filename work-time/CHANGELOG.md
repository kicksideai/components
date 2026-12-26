# Changelog

## [0.1.12](https://github.com/kicksideai/components/compare/work-time-v0.1.11...work-time-v0.1.12) (2026-12-26)


### Bug Fixes

* **work:** harden retryable checks, command error booleans, and pack manifests ([#731](https://github.com/kicksideai/components/issues/731)) ([10436b2](https://github.com/kicksideai/components/commit/10436b216ca96ae15d71c06e95bfb51ee25dbd17))

## [0.1.11](https://github.com/kicksideai/components/compare/work-time-v0.1.10...work-time-v0.1.11) (2026-12-24)


### Features

* **work-time:** ask before worklog delete tools run ([#644](https://github.com/kicksideai/components/issues/644)) ([fe89025](https://github.com/kicksideai/components/commit/fe89025c6555d58780f50998534729750aae2e60))

## [0.1.10](https://github.com/kicksideai/components/compare/work-time-v0.1.9...work-time-v0.1.10) (2026-12-23)


### Bug Fixes

* **work-search,work-planning,work-time:** adopt 0.1.55-era tables via additive stage/restore migrations ([#700](https://github.com/kicksideai/components/issues/700)) ([2bc8ed7](https://github.com/kicksideai/components/commit/2bc8ed7cd864c58a672b3eb3ec27414be2dae898))

## [0.1.9](https://github.com/kicksideai/components/compare/work-time-v0.1.8...work-time-v0.1.9) (2026-12-22)


### Bug Fixes

* **work-planning,work-search,work-time:** add requirement defaults for Work 0.1.55 updates ([#694](https://github.com/kicksideai/components/issues/694)) ([eb3ac4c](https://github.com/kicksideai/components/commit/eb3ac4cea8beb28a5de64a6a7ae7bed57732cbd1))

## [0.1.8](https://github.com/kicksideai/components/compare/work-time-v0.1.7...work-time-v0.1.8) (2026-12-21)


### Features

* **work-kanban,work-pack-case,work-pack-cicd:** Kanban screens, stage runs, and the Support queue and Release pipeline packs ([#624](https://github.com/kicksideai/components/issues/624)) ([ea6ae9a](https://github.com/kicksideai/components/commit/ea6ae9ae1bc3d065ee3ce051258bb71160cf68e8))

## [0.1.7](https://github.com/kicksideai/components/compare/work-time-v0.1.6...work-time-v0.1.7) (2026-12-08)


### Bug Fixes

* migrate projection waits to coverage tokens ([#584](https://github.com/kicksideai/components/issues/584)) ([385b774](https://github.com/kicksideai/components/commit/385b7744b941268b3d52e5fac77facf83659693c))

## [0.1.6](https://github.com/kicksideai/components/compare/work-time-v0.1.5...work-time-v0.1.6) (2026-12-06)


### Bug Fixes

* **work-plugins:** align module packaging and access with KickSide conventions ([#549](https://github.com/kicksideai/components/issues/549)) ([6bfbc7e](https://github.com/kicksideai/components/commit/6bfbc7ee9eb231e9e9108bcddcd8d5beed85d0b3))
* **work:** use Core freshness tokens for projection reads ([#547](https://github.com/kicksideai/components/issues/547)) ([4b0926c](https://github.com/kicksideai/components/commit/4b0926c1fcc98dbb75e7ae93a39ed770a126816e))

## [0.1.5](https://github.com/kicksideai/components/compare/work-time-v0.1.4...work-time-v0.1.5) (2026-12-03)


### Bug Fixes

* make Planning and Time agent tools opt-in ([#529](https://github.com/kicksideai/components/issues/529)) ([2392f15](https://github.com/kicksideai/components/commit/2392f15ce128a02637d525ca30fe6b2cf4dead27))

## [0.1.4](https://github.com/kicksideai/components/compare/work-time-v0.1.3...work-time-v0.1.4) (2026-12-03)


### Bug Fixes

* declare encryption keys for Work modules ([#515](https://github.com/kicksideai/components/issues/515)) ([494601b](https://github.com/kicksideai/components/commit/494601b503a9c6cec1c38b1d5b2912eebfc7f3d0))
* declare package dependencies and preserve Work errors ([#517](https://github.com/kicksideai/components/issues/517)) ([f21487c](https://github.com/kicksideai/components/commit/f21487c408d071fc46fb4595ffad28688f9256e1))

## [0.1.3](https://github.com/kicksideai/components/compare/work-time-v0.1.2...work-time-v0.1.3) (2026-12-03)


### Bug Fixes

* return typed errors from Work plugins ([#504](https://github.com/kicksideai/components/issues/504)) ([35cc1fb](https://github.com/kicksideai/components/commit/35cc1fb3f98045c66c3dfdeedb27da8373f7b72d))
* **work-time:** align automation discovery, teardown, and worklog errors ([#498](https://github.com/kicksideai/components/issues/498)) ([e13587a](https://github.com/kicksideai/components/commit/e13587a3c4917dec21afc79f200e6a85e524a4df))
* **work-time:** preserve estimate triggers across append retries ([#511](https://github.com/kicksideai/components/issues/511)) ([9500f21](https://github.com/kicksideai/components/commit/9500f2192bed5e569e9803b106d05afb77e2e793))

## [0.1.2](https://github.com/kicksideai/components/compare/work-time-v0.1.1...work-time-v0.1.2) (2026-12-02)


### Features

* **work:** handbook conformance rewrite of the Work family ([#474](https://github.com/kicksideai/components/issues/474)) ([753fe24](https://github.com/kicksideai/components/commit/753fe2465929c9de2c3f6e7011e224d301e704e9))


### Bug Fixes

* default boot, member time logging, Search resolvers, PIM tools and Mail table names ([#476](https://github.com/kicksideai/components/issues/476)) ([4942e1c](https://github.com/kicksideai/components/commit/4942e1c398e70bcb5ea79f90a8cbb17a1c09c3b2))
* PIM retention deadline lost mid-pass; host-bound UI gateways; module consistency ([#478](https://github.com/kicksideai/components/issues/478)) ([a40089c](https://github.com/kicksideai/components/commit/a40089c600578914ce75d26f10970330d15c901f))

## [0.1.1](https://github.com/kicksideai/components/compare/work-time-v0.1.0...work-time-v0.1.1) (2026-11-25)


### Bug Fixes

* **work:** keep Planning snapshots stable across index rebuilds ([#451](https://github.com/kicksideai/components/issues/451)) ([6fafe2b](https://github.com/kicksideai/components/commit/6fafe2bd2a9ca5c814a13a2c6293b9ba76024831))

## 0.1.0 (2026-11-24)


### Bug Fixes

* **work-time:** add the Time plugin schema and storage ([#424](https://github.com/kicksideai/components/issues/424)) ([7778e53](https://github.com/kicksideai/components/commit/7778e53bd2e047b8198797ed1d084f61d0126956))
* **work-time:** commit the test harness and run it in CI ([#437](https://github.com/kicksideai/components/issues/437)) ([a5b7e53](https://github.com/kicksideai/components/commit/a5b7e5343a7e5f840f4a2a0c6da3c33f5043ab73))
* **work-time:** commit worklogs with caller ACLs and declared events ([#426](https://github.com/kicksideai/components/issues/426)) ([326f10b](https://github.com/kicksideai/components/commit/326f10b96dbfa6c096b4a8555cde3597bffcbad1))
* **work-time:** list Work Time under Time tracking ([#436](https://github.com/kicksideai/components/issues/436)) ([6b7802e](https://github.com/kicksideai/components/commit/6b7802ea2426ff6f1c29e38741fd5211d6efeb76))
* **work-time:** project estimate changes and drain retired worklogs ([#430](https://github.com/kicksideai/components/issues/430)) ([8e03568](https://github.com/kicksideai/components/commit/8e0356816ef2d303e2043e5b6114287ddfb6a59d))
* **work-time:** report authorized time through generated transports ([#431](https://github.com/kicksideai/components/issues/431)) ([783b39b](https://github.com/kicksideai/components/commit/783b39b2a55b15faf1967378cc16f0334029cc5e))
