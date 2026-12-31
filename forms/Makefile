# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := forms
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),$(patsubst $(MODULE)-v%,%,$(shell git tag --merged HEAD --list "$(MODULE)-v*" --sort=-version:refname 2>/dev/null | head -n 1)),0.1.0)
WIPPY_ARGS ?=
PLATFORM_SOURCE ?= ../../kickside
STRUCTURE_PLATFORM_ARGS ?= $(foreach dir,$(wildcard $(PLATFORM_SOURCE)/core $(PLATFORM_SOURCE)/platform),--platform "$(dir)")

SHELL := bash
.SHELLFLAGS := -o pipefail -ec

.PHONY: setup ui-setup ui-lock build typecheck lint test pack verify lockrefresh publish
setup: ui-setup
	$(WIPPY) update

ui-setup:
	npm --prefix ui ci --no-fund --no-audit --cache "$(CURDIR)/.wippy/npm-cache"

ui-lock:
	npm --prefix ui install --package-lock-only --cache "$(CURDIR)/.wippy/npm-cache"

build: ui-setup
	npm --prefix ui run build
typecheck:
	npm --prefix ui run type-check
	ui/node_modules/.bin/tsc --noEmit --strict --target es2022 --module nodenext static/*.d.ts
lint:
	$(WIPPY) lint --strict-any --ns kickside.forms --ns 'kickside.forms.*'
	node ../scripts/check_structure.mjs . --greenfield $(MODULE) $(STRUCTURE_PLATFORM_ARGS)
test:
	cd test && $(WIPPY) install && WIPPY_TEST_REQUIRE_CASES=1 $(WIPPY) test
	node --test test/*.test.mjs
	npm --prefix ui test
test-pg:
	cd test && $(WIPPY) install && WIPPY_TEST_REQUIRE_CASES=1 $(WIPPY) test --profile postgres $(WIPPY_ARGS)
pack:
	$(WIPPY) pack --module kickside/forms --embed kickside.forms:ui_fs .wippy/forms.wapp
lockrefresh:
	$(WIPPY) update
verify: build typecheck lockrefresh lint test pack
publish:
	$(WIPPY) publish --config . --version $(VERSION) --create --module-visibility public --module-type plugin --embed kickside.forms:ui_fs
