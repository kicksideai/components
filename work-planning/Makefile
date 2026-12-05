# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := work-planning
SIBLING_INDEXES := ../work-kanban/src/_index.yaml ../work-search/src/_index.yaml ../work/src/_index.yaml ../agent-onboarding/src/_index.yaml ../sso/src/_index.yaml ../dashboard/src/_index.yaml
ifeq ($(words $(wildcard $(SIBLING_INDEXES))),$(words $(SIBLING_INDEXES)))
WORKSPACE_PROFILE := local-workspace
endif
WORKSPACE_ARGS := $(if $(WORKSPACE_PROFILE),--profile $(WORKSPACE_PROFILE))
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
TEST_ARGS ?=
WORK_PLANNING_PG_PORT ?= 5438
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup ui-kit ui-setup ui-lock ui-test test-ui typecheck build check lint test test-pg structure verify
setup: ui-setup
	cd test && "$(WIPPY)" update $(WORKSPACE_ARGS)

ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then "$(WIPPY)" install; else "$(WIPPY)" update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	"$(WIPPY)" artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy

ui-setup: ui-kit
	npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"

ui-lock: ui-kit
	npm --prefix ui install --package-lock-only --cache "$(CURDIR)/.wippy/npm-cache"

ui-test test-ui:
	npm --prefix ui test -- $(UI_TEST_ARGS)

typecheck:
	npm --prefix ui run type-check

build: ui-kit
	@test -L ui/node_modules/@kickside/ui-kit || npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"
	npm --prefix ui run build

check:
	node scripts/generate-contracts.mjs --check
	WIPPY="$(WIPPY)" WORKSPACE_PROFILE="$(WORKSPACE_PROFILE)" node scripts/check-module.mjs

lint:
	cd test && "$(WIPPY)" lint $(WORKSPACE_ARGS) --strict-any --level warning --ns kickside.work.planning --ns 'kickside.work.planning.*' $(TEST_ARGS)

test: lockrefresh
	cd test && WIPPY="$(WIPPY)" ./run.sh $(WORKSPACE_ARGS) $(TEST_ARGS)

test-pg:
	$(MAKE) test TEST_ARGS="--profile postgres --set vars.pg_port=$(WORK_PLANNING_PG_PORT) $(TEST_ARGS)"

structure:
ifeq ($(words $(wildcard ../work/Makefile ../scripts/check_structure.py)),2)
	$(MAKE) -C ../work structure STRUCTURE_MODULE=$(MODULE)
else
	$(MAKE) check
endif

verify: setup
	$(MAKE) lint typecheck build
	$(MAKE) check test-ui test structure

lockrefresh:
	cd test && "$(WIPPY)" update $(WORKSPACE_ARGS)

dev: ui-setup
	npm --prefix ui run dev

.PHONY: init lockrefresh postgres-up postgres-down release-check publish dev
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(WORK_PLANNING_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(WORK_PLANNING_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin --embed kickside.work.planning:ui_fs

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1
