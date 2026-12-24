# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
KICKSIDE_SOURCE_ROOT ?= $(abspath ../../kickside)
NPM_INSTALL ?= npm ci --no-audit --no-fund
WIPPY_ARGS ?=
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

EMBED := --embed kickside.dashboards:ui_fs --embed kickside.dashboards:tile_helper_fs

.PHONY: ui-kit ui-setup build-ui build-page build-page-view build-layout build-tiles build typecheck test-ui setup lockrefresh lint strict check test test-pg pack verify

ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then $(WIPPY) install; else $(WIPPY) update; fi
	@version="$$(awk '/name: kickside\/ui-kit$$/ { found = 1 } found && /version:/ { print $$2; exit }' ui/build-inputs/wippy.lock)"; \
	$(WIPPY) artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy

ui-setup: ui-kit
	npm --prefix ui ci --no-audit --no-fund --cache "$(CURDIR)/.wippy/npm-cache"
	cd frontend/packages/dash-tile-helper && $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache"
	cd frontend/web-components/dash-tiles && $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache"
	cd frontend/web-components/dashboard-layout && $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache"
	cd frontend/applications/dashboard-page && $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache"

# Build order matters: ui/ clears static/ first, then frontend/ builds into static/page and static/wc/*.
build: build-ui build-page build-page-view build-layout build-tiles

build-ui: ui-kit
	@test -L ui/node_modules/@kickside/ui-kit || npm --prefix ui ci --no-audit --no-fund --cache "$(CURDIR)/.wippy/npm-cache"
	npm --prefix ui run build

build-page:
	cd frontend/applications/dashboard-page && (test -d node_modules || $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache") && npm run build -- --outDir ../../../static/page --emptyOutDir

build-page-view:
	cd frontend/applications/dashboard-page && (test -d node_modules || $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache") && npm run build:component -- --outDir ../../../static/wc/dashboard-page-view --emptyOutDir

build-layout:
	cd frontend/web-components/dashboard-layout && (test -d node_modules || $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache") && npm run build -- --outDir ../../../static/wc/dashboard-layout --emptyOutDir

build-tiles:
	cd frontend/web-components/dash-tiles && (test -d node_modules || $(NPM_INSTALL) --cache "$(CURDIR)/.wippy/npm-cache") && npm run build -- --outDir ../../../static/wc/dash-tiles --emptyOutDir

typecheck:
	npm --prefix ui run typecheck
	cd frontend/packages/dash-tile-helper && npm run typecheck
	cd frontend/web-components/dash-tiles && npm run typecheck
	cd frontend/web-components/dashboard-layout && npm run typecheck
	cd frontend/applications/dashboard-page && npm run typecheck

test-ui:
	npm --prefix ui test
	cd frontend/packages/dash-tile-helper && npm test
	cd frontend/web-components/dash-tiles && npm test
	cd frontend/web-components/dashboard-layout && npm test
	cd frontend/applications/dashboard-page && npm test

setup:
	cd test && $(WIPPY) install

lockrefresh:
	cd test && $(WIPPY) update

lint:
	cd test && $(WIPPY) lint --ns kickside.dashboards --ns 'kickside.dashboards.*' $(WIPPY_ARGS)

strict:
	cd test && $(WIPPY) lint --strict-any --level warning --ns kickside.dashboards --ns 'kickside.dashboards.*' $(WIPPY_ARGS)

check:
	WIPPY="$(WIPPY)" node scripts/check-module.mjs

test:
	@mkdir -p test/.wippy
	@test_http_address=$$(node -e 'const net=require("node:net");const s=net.createServer();s.listen(0,"127.0.0.1",()=>{const a=s.address();console.log("127.0.0.1:"+a.port);s.close();});'); \
	cd test && $(WIPPY) test --set "vars.http_address=$$test_http_address" $(WIPPY_ARGS) 2>&1 | tee .wippy/test-result.log
	! grep -Eq 'FAILED|No tests found|No tests match filter' test/.wippy/test-result.log
	grep -Eq '[1-9][0-9]* tests' test/.wippy/test-result.log

test-pg:
	$(MAKE) test WIPPY_ARGS="--profile postgres $(WIPPY_ARGS)"

pack:
	mkdir -p .wippy/dist
	cd test && $(WIPPY) pack --module kickside/dashboards $(EMBED) ../.wippy/dist/dashboards.wapp

verify: build typecheck test-ui lint test
