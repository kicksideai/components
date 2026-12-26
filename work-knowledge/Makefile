# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := work-knowledge
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0-beta.1)
WIPPY_ARGS ?=
WORK_KNOWLEDGE_PG_PORT ?= 5442
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup ui-kit ui-setup ui-lock ui-test test-ui typecheck build check lint test test-pg structure verify
setup: ui-setup
	cd test && $(WIPPY) update
ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then $(WIPPY) install; else $(WIPPY) update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	$(WIPPY) artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy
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
	WIPPY="$(WIPPY)" node scripts/check-module.mjs
lint:
	cd test && $(WIPPY) lint --ns kickside.work.knowledge --ns 'kickside.work.knowledge.*' --ns app --level warning $(WIPPY_ARGS)
test:
	WIPPY="$(WIPPY)" bash test/run.sh $(WIPPY_ARGS)
test-pg:
	WIPPY="$(WIPPY)" bash test/run.sh --profile postgres --set vars.pg_port=$(WORK_KNOWLEDGE_PG_PORT) $(WIPPY_ARGS)

structure:
	$(MAKE) -C ../work structure STRUCTURE_MODULE=$(MODULE)

verify: setup
	$(MAKE) lint typecheck build
	$(MAKE) check test-ui test structure

lockrefresh:
	cd test && "$(WIPPY)" update

dev: ui-setup
	npm --prefix ui run dev

.PHONY: init lockrefresh postgres-up postgres-down release-check publish dev
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(WORK_KNOWLEDGE_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(WORK_KNOWLEDGE_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin --embed kickside.work.knowledge:ui_fs

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1
