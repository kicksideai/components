# kickside/research — web-component module. The repository release driver
# derives publication metadata and exact embeds from wippy.yaml.

.PHONY: build dev typecheck test-ui publish lint test ui-kit
# @kickside/ui-kit is a build input: ui/build-inputs/wippy.lock pins it and this
# target materializes the locked artifact into ui/.wippy for npm to link.
ui-kit:
	cd ui/build-inputs && if [ -f wippy.lock ]; then wippy install; else wippy update; fi
	@version="$$(awk '$$1 == "version:" {print $$2; exit}' ui/build-inputs/wippy.lock)"; \
	wippy artifacts materialize "ui/build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy
build: ui-kit
	cd ui && npm ci && npm run build
dev:
	cd ui && npm run dev
typecheck: ui-kit
	cd ui && npm ci --include=dev --no-audit --no-fund && ./node_modules/.bin/vue-tsc --noEmit -p tsconfig.json
test-ui: ui-kit
	cd ui && { [ -d node_modules ] || npm ci --include=dev --no-audit --no-fund; } && npm test
lint:
	cd test && wippy install $(WIPPY_INSTALL_ARGS) && wippy lint $(WIPPY_LINT_ARGS) --ns 'kickside.research' --ns 'kickside.research.*'
test:
	cd test && wippy test $(WIPPY_TEST_ARGS)
publish:
	@echo "Releases use GitHub Release Please (.github/workflows/release.yml)." >&2
	@exit 1

.PHONY: lockrefresh
lockrefresh:
	cd test && wippy update $(WIPPY_UPDATE_ARGS)
