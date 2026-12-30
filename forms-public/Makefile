# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
WIPPY ?= wippy
MODULE := forms-public
VERSION ?= $(or $(shell cat version.txt 2>/dev/null),0.1.0)
.PHONY: build lockrefresh lint test pack verify publish
build:
	cp ../forms/static/core.js ../forms/static/element.js ../forms/static/form.css static/
lockrefresh:
	$(WIPPY) update
lint:
	$(WIPPY) lint --strict-any --ns kickside.forms.public --ns 'kickside.forms.public.*'
	node ../scripts/check_structure.mjs . --greenfield $(MODULE) --peer ../forms
test:
	node --test test/*.test.mjs
pack:
	$(WIPPY) pack --module kickside/forms-public --embed kickside.forms.public:ui_fs .wippy/forms-public.wapp
verify: build lockrefresh lint test pack
publish:
	$(WIPPY) publish --config . --version $(VERSION) --create --module-visibility public --module-type plugin --embed kickside.forms.public:ui_fs
