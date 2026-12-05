# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
VERSION ?= $(shell node -p "require('../.release-please-manifest.json')['mail'] || '0.1.0'")
SHELL := bash
.SHELLFLAGS := -o pipefail -ec
ENCRYPTION_KEY ?= 0000000000000000000000000000000000000000000000000000000000000000
export ENCRYPTION_KEY

.PHONY: setup lockrefresh check postgres-up postgres-down release-check lint typecheck check-module structure test-docs test test-pg test-faults test-faults-pg verify publish
setup lockrefresh:
	cd test && $(WIPPY) update

lint:
	cd test && $(WIPPY) lint --ns 'kickside.mail' --ns 'kickside.mail.*' $(WIPPY_ARGS)

typecheck:
	cd test && $(WIPPY) lint --strict-any --level warning --ns 'kickside.mail' --ns 'kickside.mail.*' $(WIPPY_ARGS)

test:
	WIPPY="$(WIPPY)" ./test/run.sh $(WIPPY_ARGS)

test-pg:
	WIPPY="$(WIPPY)" ./test/run.sh --profile postgres $(WIPPY_ARGS)

test-faults:
	WIPPY="$(WIPPY)" ./test/run.sh $(WIPPY_ARGS) --profile upload-race -- app.mail_library_harness:asset_race_test

test-faults-pg:
	WIPPY="$(WIPPY)" ./test/run.sh --profile postgres $(WIPPY_ARGS) --profile upload-race -- app.mail_library_harness:asset_race_test

check: structure test-docs check-module

check-module:
	WIPPY="$(WIPPY)" node scripts/check-module.mjs

structure:
	node scripts/check-module.mjs --structure-only

test-docs:
	python3 -B scripts/check-error-codes.py

verify: setup
	$(MAKE) lint typecheck check test test-faults

postgres-up:
	docker compose -f compose.test.yaml up -d --wait

postgres-down:
	docker compose -f compose.test.yaml down -v

release-check: verify
	$(WIPPY) auth status
	mkdir -p test/.wippy/pack
	TMPDIR="$(CURDIR)/test/.wippy/pack" $(WIPPY) publish --config . --version "$(VERSION)" --dry-run --create --module-visibility public --module-type plugin --embed kickside.mail.views:asset_files

publish:
	@echo "Releases use GitHub Release Please (.github/workflows/release.yml)." >&2
	@exit 1
