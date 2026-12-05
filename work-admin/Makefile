# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := work-admin
SIBLING_INDEXES := ../work/src/_index.yaml ../agent-onboarding/src/_index.yaml ../sso/src/_index.yaml ../dashboard/src/_index.yaml
ifeq ($(words $(wildcard $(SIBLING_INDEXES))),$(words $(SIBLING_INDEXES)))
WORKSPACE_PROFILE := local-workspace
endif
WORKSPACE_ARGS := $(if $(WORKSPACE_PROFILE),--profile $(WORKSPACE_PROFILE))
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
WIPPY_ARGS ?=
WORK_ADMIN_PG_PORT ?= 5434
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup lockrefresh ui-kit ui-widgets ui-setup ui-lock ui-test test-ui test-browser test-browser-shell typecheck build lint strict check test test-pg structure test-published test-scope pack verify publish
setup: ui-setup
	cd test && $(WIPPY) update $(WORKSPACE_ARGS)
	$(MAKE) ui-widgets
lockrefresh:
	cd test && $(WIPPY) update $(WORKSPACE_ARGS)
ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then $(WIPPY) install; else $(WIPPY) update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	$(WIPPY) artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy
ui-widgets:
	cd test && $(WIPPY) run widgets-fixture $(WORKSPACE_ARGS)
ui-setup: ui-kit
	npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"
	./ui/node_modules/.bin/playwright install chromium
ui-lock: ui-kit
	npm --prefix ui install --package-lock-only --cache "$(CURDIR)/.wippy/npm-cache"
ui-test test-ui:
	npm --prefix ui test -- $(UI_TEST_ARGS)
test-browser:
	npm --prefix ui test -- .browser.test.ts
test-browser-shell:
	@test -n "$$WORK_ADMIN_BROWSER_PORT" || { echo 'Set WORK_ADMIN_BROWSER_PORT to the test shell tunnel port.' >&2; exit 2; }
	@read -r session && read -r board && read -r fixture || \
		{ echo 'Pipe a fresh session, scratch board ID and unique fixture ID on separate lines.' >&2; exit 2; }; \
	read -r workflow || :; \
	printf '%s\n' "$$session" | node ui/test/admin-shell.browser.mjs; \
	printf '%s\n' "$$session" "$$board" | node ui/test/board-definition-flow.shell.browser.mjs; \
	printf '%s\n' "$$session" "$$fixture" | node ui/test/setup-and-share.browser.mjs; \
	printf '%s\n' "$$session" | node ui/test/system-navigation.browser.mjs; \
	printf '%s\n' "$$session" "$$workflow" | node ui/test/workflow-information.browser.mjs
typecheck:
	npm --prefix ui run type-check
build: ui-kit
	@test -L ui/node_modules/@kickside/ui-kit || npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"
	npm --prefix ui run build
lint:
	cd test && $(WIPPY) lint $(WORKSPACE_ARGS) --ns kickside.work.admin --ns 'kickside.work.admin.*' $(WIPPY_ARGS)
strict:
	cd test && $(WIPPY) lint $(WORKSPACE_ARGS) --strict-any --level warning --ns kickside.work.admin --ns 'kickside.work.admin.*' $(WIPPY_ARGS)
check:
	WIPPY="$(WIPPY)" WORKSPACE_PROFILE="$(WORKSPACE_PROFILE)" node scripts/check-module.mjs
test:
	cd test && WIPPY="$(WIPPY)" ./run.sh $(WORKSPACE_ARGS) $(WIPPY_ARGS)
test-pg:
	$(MAKE) test WIPPY_ARGS="--profile postgres --set vars.pg_port=$(WORK_ADMIN_PG_PORT) $(WIPPY_ARGS)"
structure:
ifeq ($(words $(wildcard ../work/Makefile ../scripts/check_structure.py)),2)
	$(MAKE) -C ../work structure STRUCTURE_MODULE=$(MODULE)
else
	$(MAKE) check
endif
test-published:
	WIPPY="$(WIPPY)" WORKSPACE_PROFILE="$(WORKSPACE_PROFILE)" node scripts/test-variant.mjs published $(WIPPY_ARGS)
test-scope:
	WIPPY="$(WIPPY)" WORKSPACE_PROFILE="$(WORKSPACE_PROFILE)" node scripts/test-variant.mjs custom-scope $(WIPPY_ARGS)
pack:
	cd test && $(WIPPY) pack $(WORKSPACE_ARGS) --module kickside/work-admin --embed kickside.work.admin:ui_fs .wippy/work-admin.wapp
	mkdir -p .wippy/pack
	TMPDIR="$(CURDIR)/.wippy/pack" $(WIPPY) publish --config . --version $(VERSION) --dry-run --create --module-visibility private --module-type plugin --embed kickside.work.admin:ui_fs
verify: setup build typecheck ui-test lint strict check test test-published test-scope pack structure
publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1

dev: ui-setup
	npm --prefix ui run dev

.PHONY: init lockrefresh postgres-up postgres-down release-check publish dev
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(WORK_ADMIN_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(WORK_ADMIN_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility private --module-type plugin --embed kickside.work.admin:ui_fs
