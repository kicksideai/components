# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# kickside/work: lint, typecheck and test the module through its harness on SQLite and PostgreSQL.
WIPPY ?= wippy
VERSION ?= $(shell node -p "require('../.release-please-manifest.json').work")
WORK_PG_PORT ?=
PLATFORM_SOURCE ?= ../../kickside
HANDBOOK_SOURCE := $(PLATFORM_SOURCE)/app/src/app/docs/kickside-development
STRUCTURE_MODULE ?= work
STRUCTURE_PEERS := work work-planning work-time work-search work-kanban work-admin work-templates work-agent-queue
STRUCTURE_PLATFORM_ARGS ?= $(foreach dir,$(wildcard $(PLATFORM_SOURCE)/core $(PLATFORM_SOURCE)/platform),--platform "$(dir)")
TEST_ARGS ?=
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup lockrefresh lint typecheck check-plugin-docs check-plugin-ids check-module-layout check-conformance check test test-pg test-bare structure verify postgres-up postgres-down release-check publish sync-handbook check-handbook
setup:
	$(WIPPY) update
	cd test && $(WIPPY) update
lockrefresh:
	$(WIPPY) update
	cd test && $(WIPPY) update
lint:
	$(WIPPY) lint
	cd test && $(WIPPY) lint
typecheck:
	cd test && $(WIPPY) lint --strict-any --level warning --ns 'kickside.work.*' --ns kickside.work \
		--ns 'example.shelf.*' --ns example.shelf --ns 'example.dispatch.*' --ns example.dispatch
test:
	cd test && WIPPY="$(WIPPY)" ./run.sh
test-pg:
	cd test && WIPPY="$(WIPPY)" PGPORT="$(or $(WORK_PG_PORT),$(PGPORT))" bash ../../test-support/postgres.sh kickside_test_work \
		bash -ec './run.sh --profile postgres --set "vars.pg_host=$$PGHOST" --set "vars.pg_port=$$PGPORT" --set "vars.pg_database=$$PGDATABASE"'
test-bare:
	cd test && WIPPY="$(WIPPY)" ./run.sh --profile bare $(TEST_ARGS)

structure:
	node ../scripts/check_structure.mjs "../$(STRUCTURE_MODULE)" $(if $(filter-out work work-templates work-search work-planning work-time,$(STRUCTURE_MODULE)),--greenfield "$(STRUCTURE_MODULE)") \
		$(foreach peer,$(STRUCTURE_PEERS),--peer "../$(peer)") $(STRUCTURE_PLATFORM_ARGS)

check-plugin-docs:
	node test/src/check-plugin-docs.test.mjs
	node scripts/check-plugin-docs.mjs

check-plugin-ids:
	if grep -REn 'kickside[./]work[-._](planning|time|search|templates|agent[-_]queue)|example[./](shelf|dispatch)' \
		src ../work-kanban/src ../work-admin/src ../work-kanban/ui/src ../work-admin/ui/src; then exit 1; else test "$$?" = 1; fi

check-conformance:
	node scripts/check-module.test.mjs
	node scripts/check-module.mjs --conformance

check-module-layout:
	node --test test/module-layout.test.mjs

check: structure check-plugin-docs check-plugin-ids check-module-layout
	node scripts/generate-contracts.mjs --check
	node scripts/check-module.test.mjs
	node --test test/storage-migrations.test.mjs
	node test/src/published-harness.test.mjs
	WIPPY="$(WIPPY)" node scripts/check-module.mjs
verify: setup
	$(MAKE) lint typecheck check test
	$(MAKE) test-bare

postgres-up:
	KICKSIDE_TEST_PG_PORT="$(or $(WORK_PG_PORT),5434)" docker compose -f compose.test.yaml up -d --wait

postgres-down:
	KICKSIDE_TEST_PG_PORT="$(or $(WORK_PG_PORT),5434)" docker compose -f compose.test.yaml down -v

release-check: verify
	$(WIPPY) auth status
	$(WIPPY) publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin

publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1

sync-handbook check-handbook:
	test -f "$(HANDBOOK_SOURCE)/developer-handbook.md"
	mkdir -p .wippy
	snapshot="$$(mktemp -d .wippy/handbook.XXXXXX)"; \
	trap 'rm -rf "$$snapshot"' EXIT; \
	rsync -a "$(HANDBOOK_SOURCE)/" "$$snapshot/"; \
	find "$$snapshot" -type f -name '*.md' -exec \
		sed -i '1{/^<!-- SPDX-License-Identifier:/!s/^/<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->\n/;}' {} +; \
	$(if $(filter sync-handbook,$@),rsync -a --delete "$$snapshot/" docs/kickside-development/,diff -qr "$$snapshot" docs/kickside-development)
