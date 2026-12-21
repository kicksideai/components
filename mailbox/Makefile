# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := mailbox
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
TEST_DIR ?= test
MAILBOX_PG_PORT ?= 5443
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: verify setup lint test test-pg structure
setup:
	cd "$(TEST_DIR)" && "$(WIPPY)" update

lint:
	cd "$(TEST_DIR)" && "$(WIPPY)" lint --ns kickside.mailbox --ns 'kickside.mailbox.*' --level warning --strict-any

test:
	cd "$(TEST_DIR)" && WIPPY="$(WIPPY)" ./run.sh $(TEST_ARGS)

test-pg:
	$(MAKE) test TEST_ARGS="--profile postgres --set vars.pg_port=$(MAILBOX_PG_PORT) $(TEST_ARGS)"

structure:
	python3 -B ../scripts/check_structure.py ../$(MODULE) --greenfield $(MODULE) $(STRUCTURE_PLATFORM_ARGS)

verify: setup
	$(MAKE) lint typecheck check test structure

lockrefresh:
	cd "$(TEST_DIR)" && "$(WIPPY)" update

typecheck:
	cd "$(TEST_DIR)" && "$(WIPPY)" lint --strict-any --level error --ns kickside.mailbox --ns 'kickside.mailbox.*'

check:
	node scripts/check-module.mjs

.PHONY: init lockrefresh postgres-up postgres-down release-check publish check typecheck
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(MAILBOX_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(MAILBOX_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1
