# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
WIPPY_ARGS ?=
PIM_SOURCE_PROFILE ?= $(if $(wildcard ../pim/wippy.yaml),local-pim)
PIM_PROFILE = $(if $(PIM_SOURCE_PROFILE),--profile $(PIM_SOURCE_PROFILE))
SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: dev release-check postgres-up postgres-down setup lockrefresh ui-kit ui-setup ui-lock ui-test test-ui typecheck build lint strict check test test-pg pack verify publish structure
setup: ui-setup
	cd test && $(WIPPY) install $(PIM_PROFILE)
lockrefresh:
	cd test && $(WIPPY) update
ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then $(WIPPY) install; else $(WIPPY) update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	$(WIPPY) artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy
ui-setup: ui-kit
	npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"
	./ui/node_modules/.bin/playwright install chromium
ui-lock: ui-kit
	npm --prefix ui install --package-lock-only --cache "$(CURDIR)/.wippy/npm-cache"
ui-test test-ui:
	npm --prefix ui test -- $(UI_TEST_ARGS)
typecheck:
	npm --prefix ui run type-check
build: ui-kit
	@test -L ui/node_modules/@kickside/ui-kit || npm --prefix ui ci --cache "$(CURDIR)/.wippy/npm-cache"
	npm --prefix ui run build
dev: ui-setup
	npm --prefix ui run dev
lint:
	cd test && $(WIPPY) lint --ns kickside.pim.admin --ns 'kickside.pim.admin.*' $(PIM_PROFILE) $(WIPPY_ARGS)
strict:
	cd test && $(WIPPY) lint --strict-any --level warning --ns kickside.pim.admin --ns 'kickside.pim.admin.*' $(PIM_PROFILE) $(WIPPY_ARGS)
check:
	WIPPY="$(WIPPY)" PIM_SOURCE_PROFILE="$(PIM_SOURCE_PROFILE)" node scripts/check-module.mjs
	node scripts/check-connection-secrets.mjs
	node --test scripts/*.test.mjs
test:
	cd test && WIPPY="$(WIPPY)" ./run.sh $(PIM_PROFILE) $(WIPPY_ARGS)
test-pg:
	cd test && WIPPY="$(WIPPY)" ./run.sh $(PIM_PROFILE) --profile postgres $(WIPPY_ARGS)
pack:
	cd test && $(WIPPY) pack $(PIM_PROFILE) --module kickside/pim-admin --embed kickside.pim.admin:ui_fs .wippy/pim-admin.wapp
release-check: verify
	$(WIPPY) auth status
	@test -n "$(VERSION)" || { echo "Set VERSION to the release candidate version." >&2; exit 1; }
	mkdir -p .wippy/pack
	TMPDIR="$(CURDIR)/.wippy/pack" $(WIPPY) publish --config . --version $(VERSION) --dry-run --create --module-visibility private --module-type plugin --embed kickside.pim.admin:ui_fs
verify: setup
	$(MAKE) build typecheck test-ui lint strict check test pack
publish:
	@echo "Releases use the repository's Release Please workflow." >&2
	@exit 1

structure:
	node scripts/check-module.mjs --structure-only

postgres-up:
	docker compose -f compose.test.yaml up -d --wait
postgres-down:
	docker compose -f compose.test.yaml down -v
