# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := forms-admin
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
WIPPY_ARGS ?=

SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup ui-kit ui-setup ui-lock build typecheck lint test pack verify lockrefresh publish
setup: ui-setup
	$(WIPPY) update

ui-kit:
	cd ui/build-inputs && if [[ -f wippy.lock ]]; then $(WIPPY) install; else $(WIPPY) update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	$(WIPPY) artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy

ui-setup: ui-kit
	npm --prefix ui ci --no-fund --no-audit --cache "$(CURDIR)/.wippy/npm-cache"

ui-lock: ui-kit
	npm --prefix ui install --package-lock-only --cache "$(CURDIR)/.wippy/npm-cache"

build: ui-setup
	npm --prefix ui run build
typecheck:
	npm --prefix ui run type-check
lint:
	$(WIPPY) lint --strict-any --ns kickside.forms.admin --ns 'kickside.forms.admin.*'
	node ../scripts/check_structure.mjs . --greenfield $(MODULE)
test:
	npm --prefix ui test
	node --test test/*.test.mjs
pack:
	$(WIPPY) pack --module kickside/forms-admin --embed kickside.forms.admin:ui_fs .wippy/forms-admin.wapp
lockrefresh:
	$(WIPPY) update
verify: build typecheck lockrefresh lint test pack
publish:
	$(WIPPY) publish --config . --version $(VERSION) --create --module-visibility public --module-type plugin --embed kickside.forms.admin:ui_fs
