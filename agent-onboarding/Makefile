.PHONY: build dev typecheck test lint setup lockrefresh
build: ui-install
	cd ui && npm run build
dev:
	cd ui && npm run dev
typecheck: ui-install
	cd ui && ./node_modules/.bin/vue-tsc --noEmit -p tsconfig.json
setup:
	cd test && wippy update --src-dir . && wippy install $(WIPPY_INSTALL_ARGS)
lint:
	cd test && wippy lint $(WIPPY_LINT_ARGS) --ns 'kickside.agent_onboarding' --ns 'kickside.agent_onboarding.*'
test:
	cd test && wippy test $(WIPPY_TEST_ARGS)
lockrefresh:
	cd test && wippy update $(WIPPY_UPDATE_ARGS)
	cd ui && npm install --package-lock-only --include=dev --no-audit --no-fund

# @kickside/ui-kit is a build input: build-inputs/wippy.lock pins it and this
# materializes it into ui/.wippy.
.PHONY: ui-kit ui-install
ui-kit:
	cd build-inputs && wippy install
	version=$$(awk '/name: kickside\/ui-kit$$/ { found = 1 } found && /version:/ { print $$2; exit }' build-inputs/wippy.lock); \
	wippy artifacts materialize "build-inputs/.wippy/vendor/kickside/ui-kit-$$version.wapp" kickside.ui_kit:package_fs --root ui/.wippy
ui-install: ui-kit
	cd ui && npm ci --include=dev --no-audit --no-fund
