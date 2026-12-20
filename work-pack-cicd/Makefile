# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := work-pack-cicd
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0-beta.1)
TEST_DIR ?= test
WORK_PACK_CICD_PG_PORT ?= 5442
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: init setup lockrefresh lint typecheck check test test-pg structure verify pack postgres-up postgres-down release-check publish
init:
	@node -e "if (!require('./.kickside-module.json').initialized) process.exit(1)"

setup:
	cd "$(TEST_DIR)" && "$(WIPPY)" update

lockrefresh:
	cd "$(TEST_DIR)" && "$(WIPPY)" update

lint:
	cd "$(TEST_DIR)" && "$(WIPPY)" lint --ns kickside.work.pack.cicd --ns 'kickside.work.pack.cicd.*' --level warning --strict-any

typecheck:
	cd "$(TEST_DIR)" && "$(WIPPY)" lint --strict-any --level error --ns kickside.work.pack.cicd --ns 'kickside.work.pack.cicd.*' --ns app

check:
	node scripts/check-module.mjs

test:
	cd "$(TEST_DIR)" && WIPPY="$(WIPPY)" ./run.sh $(TEST_ARGS)

test-pg:
	$(MAKE) test TEST_ARGS="--profile postgres --set vars.pg_port=$(WORK_PACK_CICD_PG_PORT) $(TEST_ARGS)"

structure:
	$(MAKE) -C ../work structure STRUCTURE_MODULE=$(MODULE)

verify: setup
	$(MAKE) lint typecheck check test structure

pack:
	mkdir -p "$(TEST_DIR)/.wippy"
	cd "$(TEST_DIR)" && "$(WIPPY)" pack --module kickside/work-pack-cicd .wippy/work-pack-cicd.wapp

postgres-up:
	KICKSIDE_TEST_PG_PORT=$(WORK_PACK_CICD_PG_PORT) docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT=$(WORK_PACK_CICD_PG_PORT) docker compose -f compose.test.yaml down -v

release-check: verify
	"$(WIPPY)" auth status
	"$(WIPPY)" publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1
