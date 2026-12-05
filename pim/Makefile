# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# kickside/pim: backend module and isolated published-platform harness.
WIPPY ?= wippy
SHELL := bash
.SHELLFLAGS := -o pipefail -ec
WIPPY_ARGS ?=

.PHONY: postgres-up postgres-down publish setup lockrefresh lint typecheck strict check check-module structure plugin-structure test test-bare test-pg test-pg-snapshot pack verify release-check
setup:
	$(WIPPY) install
	cd test && $(WIPPY) install
lockrefresh:
	$(WIPPY) update
	cd test && $(WIPPY) update
lint:
	cd test && $(WIPPY) lint --ns kickside.pim --ns 'kickside.pim.*' --ns 'example.*' $(WIPPY_ARGS)
strict: typecheck
typecheck:
	cd test && $(WIPPY) lint --strict-any --level warning --ns 'kickside.pim.*' --ns kickside.pim
check: check-module
check-module:
	node scripts/generate-contracts.mjs --check
	node scripts/check-plugin-docs.mjs
	node scripts/check-connection-secrets.mjs
	node --test scripts/*.test.mjs
	python3 -B scripts/test-pim-plans.py
	WIPPY="$(WIPPY)" node scripts/check-module.mjs
structure:
	node scripts/check-module.mjs --structure-only
plugin-structure:
	if grep -ERn 'example(\.(shelf|third|cap)[:.]|/(shelf|third-plugin|cap-consumer|cap-provider))|app\.compliance[:.]' src; then exit 1; else test $$? -eq 1; fi
test:
	cd test && WIPPY="$(WIPPY)" ./run.sh $(WIPPY_ARGS)
test-bare:
	cd test && WIPPY="$(WIPPY)" ./run.sh --profile bare $(WIPPY_ARGS) \
		app:pim_bare_test app:catalog_test app:schema_test app:product_http_test app:access_test \
		app:query_test app:projection_test app:release_test app:history_test app:trash_test \
		app:lifecycle_test app:terms_test app:version_test app:idempotency_test
test-pg:
	cd test && WIPPY="$(WIPPY)" ./run.sh --profile postgres $(if $(PIM_PG_PORT),--set vars.pg_port=$(PIM_PG_PORT)) $(WIPPY_ARGS)
test-pg-snapshot:
	cd test && WIPPY="$(WIPPY)" bash postgres-snapshot.sh
pack:
	mkdir -p .wippy
	cd test && $(WIPPY) pack --module kickside/pim ../.wippy/pim.wapp
verify: setup
	$(MAKE) lint strict check pack test-bare test
release-check: verify
	$(WIPPY) auth status
	@test -n "$(VERSION)" || { echo "Set VERSION to the release candidate version." >&2; exit 1; }
	mkdir -p .wippy/tmp
	TMPDIR="$(CURDIR)/.wippy/tmp" $(WIPPY) publish --version "$(VERSION)" --dry-run --create --module-visibility private --module-type plugin
publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1

postgres-up:
	docker compose -f compose.test.yaml up -d --wait
postgres-down:
	docker compose -f compose.test.yaml down -v
