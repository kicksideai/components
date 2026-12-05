# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := work-time
SIBLING_INDEXES := ../work/src/_index.yaml ../work-planning/src/_index.yaml ../agent-onboarding/src/_index.yaml ../sso/src/_index.yaml ../dashboard/src/_index.yaml
ifeq ($(words $(wildcard $(SIBLING_INDEXES))),$(words $(SIBLING_INDEXES)))
WORKSPACE_PROFILE := local-workspace
endif
WORKSPACE_ARGS := $(if $(WORKSPACE_PROFILE),--profile $(WORKSPACE_PROFILE))
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
TEST_DIR ?= test
WORK_TIME_PG_PORT ?= 5434
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup lint test test-pg structure verify
setup:
	cd "$(TEST_DIR)" && "$(WIPPY)" $(if $(WORKSPACE_PROFILE),install,update) $(WORKSPACE_ARGS)

lint:
	cd "$(TEST_DIR)" && "$(WIPPY)" lint $(WORKSPACE_ARGS) --ns kickside.work.time --ns 'kickside.work.time.*' --level warning

test:
	cd "$(TEST_DIR)" && WIPPY="$(WIPPY)" ./run.sh $(WORKSPACE_ARGS) $(TEST_ARGS)

test-pg:
	$(MAKE) test TEST_ARGS="--profile postgres --set vars.pg_port=$(WORK_TIME_PG_PORT) $(TEST_ARGS)"

structure:
ifeq ($(words $(wildcard ../work/Makefile ../scripts/check_structure.py)),2)
	$(MAKE) -C ../work structure STRUCTURE_MODULE=$(MODULE)
else
	$(MAKE) check
endif

verify: setup
	$(MAKE) lint typecheck check test structure

lockrefresh:
	cd "$(TEST_DIR)" && "$(WIPPY)" update $(WORKSPACE_ARGS)

typecheck:
	cd "$(TEST_DIR)" && "$(WIPPY)" lint $(WORKSPACE_ARGS) --strict-any --level error --ns kickside.work.time --ns 'kickside.work.time.*'

check:
	node scripts/check-module.mjs
	node scripts/generate-contracts.mjs --check

.PHONY: init lockrefresh postgres-up postgres-down release-check publish check typecheck
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(WORK_TIME_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(WORK_TIME_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1
