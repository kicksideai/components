# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := work-kanban
SIBLING_INDEXES := ../work-search/src/_index.yaml ../work-time/src/_index.yaml ../work-planning/src/_index.yaml ../work/src/_index.yaml ../agent-onboarding/src/_index.yaml ../sso/src/_index.yaml ../dashboard/src/_index.yaml
ifeq ($(words $(wildcard $(SIBLING_INDEXES))),$(words $(SIBLING_INDEXES)))
WORKSPACE_PROFILE := local-workspace
endif
WORKSPACE_ARGS := $(if $(WORKSPACE_PROFILE),--profile $(WORKSPACE_PROFILE))
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
WIPPY_ARGS ?=
WORK_KANBAN_PG_PORT ?= 5434
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup ui-kit ui-setup ui-lock build typecheck ui-test test-ui test-browser lint test test-pg structure pack pack-public check verify
setup: ui-setup
	cd test && $(WIPPY) update $(WORKSPACE_ARGS)

ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then $(WIPPY) install; else $(WIPPY) update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	$(WIPPY) artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy

ui-setup: ui-kit
	npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"

ui-lock: ui-kit
	npm --prefix ui install --package-lock-only --cache "$(CURDIR)/.wippy/npm-cache"

build: ui-kit
	@test -L ui/node_modules/@kickside/ui-kit || npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"
	npm --prefix ui run build

typecheck:
	npm --prefix ui run type-check

ui-test test-ui:
	npm --prefix ui test -- $(UI_TEST_ARGS)

test-browser:
	@test -r "$$KANBAN_BROWSER_VISUAL" && test -r "$$KANBAN_BROWSER_FIXTURE" || \
		{ echo 'Set KANBAN_BROWSER_VISUAL and KANBAN_BROWSER_FIXTURE to the seeded shell fixture files.' >&2; exit 2; }
	@test -d "$$KANBAN_BROWSER_EVIDENCE" || { echo 'Set KANBAN_BROWSER_EVIDENCE to an existing output directory.' >&2; exit 2; }
	npm --prefix ui test -- --dir ../test/browser --maxWorkers 1

lint:
	cd test && $(WIPPY) lint $(WORKSPACE_ARGS) --ns kickside.work.kanban --ns 'kickside.work.kanban.*' $(WIPPY_ARGS)

test:
	cd test && WIPPY="$(WIPPY)" ./run.sh $(WORKSPACE_ARGS) $(WIPPY_ARGS)

test-pg:
	$(MAKE) test WIPPY_ARGS="--profile postgres --set vars.pg_port=$(WORK_KANBAN_PG_PORT) $(WIPPY_ARGS)"

structure:
ifeq ($(words $(wildcard ../work/Makefile ../scripts/check_structure.py)),2)
	$(MAKE) -C ../work structure STRUCTURE_MODULE=$(MODULE)
else
	$(MAKE) check
endif

check:
	node scripts/check-module.mjs
	node --test test/package.test.mjs

pack: build
	cd test && $(WIPPY) pack $(WORKSPACE_ARGS) --module kickside/work-kanban --embed kickside.work.kanban:ui_fs .wippy/work-kanban.wapp

pack-public: build
	mkdir -p .wippy/pack
	TMPDIR="$(CURDIR)/.wippy/pack" $(WIPPY) publish --config . --version $(VERSION) --dry-run --create --module-visibility public --module-type plugin --embed kickside.work.kanban:ui_fs

verify: setup build typecheck ui-test lint test check pack structure

lockrefresh:
	cd test && "$(WIPPY)" update $(WORKSPACE_ARGS)

dev: ui-setup
	npm --prefix ui run dev

.PHONY: init lockrefresh postgres-up postgres-down release-check publish dev
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(WORK_KANBAN_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(WORK_KANBAN_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin --embed kickside.work.kanban:ui_fs

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1
