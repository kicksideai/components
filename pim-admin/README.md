<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# PIM administration

`kickside/pim-admin` configures PIM catalogs on **System → Catalogs**. It installs
two host-mounted web components: `kickside-pim-admin` selects and creates catalogs;
`kickside-pim-catalog-settings` edits one catalog, with `catalog-id` and `embedded`
inputs. It does not install a product navigation item or consumer pages.

Each opening of the Create catalog dialog starts a new create intent. Retrying
the same creation in the open dialog reuses its idempotency key, so a lost
response can be recovered with the original catalog ID.

The settings builder covers fields and types, dimensions, vocabularies and terms,
families and requirements, channels and sources, plugins and scopes, policy, form layout, history, and
the declaration. Schema edits remain one draft until review and apply. Applying
uses the exact reviewed declaration, plugin configuration, and expected schema
generation. Term writes and active plugin configuration save separately. Form layout
shares that draft and review; history reads the existing catalog audit endpoint. Product browsing and product editing are outside this module.

Bind `kickside.pim.admin:ui_server` to the host HTTP service and
`kickside.pim.admin:api_router` to an authenticated router with `token_auth` and
`endpoint_firewall`. The bundle is served at `/kickside-pim-admin`. The Catalogs
tab is visible to PIM management roles with `kickside.pim.api:create.endpoint`
access. The directory shows catalogs the caller can administer and uses the catalog API's
caller capabilities for the Create catalog and Application defaults actions. The optional
`kickside.pim.admin.security:user_security_scope` binding defaults to platform
Members. Its public `module_access` policy composes exact discovery, endpoint,
and runtime grants for this module's entries; it grants no PIM catalog ACL.

All catalog calls use the signed-in user's PIM backend endpoints. Two helpers
verify catalog schema read access and catalog ADMIN access:

- `POST /pim-admin/catalogs/{id}/principal_labels` resolves at most 200 user/group references through the directory contract, with a 4 MiB request body limit.
- `GET /pim-admin/catalogs/{id}/policy_defaults` and the `PIMPolicyDefaults` administration tool use the catalog contract's `policy_defaults` method. It requires catalog READ and ADMIN and reads the caller-visible PIM namespace through Settings. The result describes deployment defaults independently of catalog overrides.

Install a `kickside/pim` release that supplies the catalog directory capabilities.
Readers and writers cannot apply schemas or configure plugins.

```sh
make setup build typecheck test-ui
make lint strict check test pack
make postgres-up
make test-pg
make postgres-down
```

Use Wippy v0.3.60a or newer (`WIPPY=/path/to/wippy`). `test/.wippy.yaml` replaces
`kickside/pim-admin` with this source and resolves published PIM from Hub. The Makefile selects the harness's local PIM profile when the sibling is present. Set `PIM_SOURCE_PROFILE=` to verify against Hub in the monorepo.
The harness mounts real HTTP endpoints and resolves persisted users' installation
scopes; it supplies no permissive policy to Members. SQLite runs start with a
fresh file. The PostgreSQL profile uses the Compose test server on loopback port 5435. The runner fails on empty
or failing suites. UI tests include Chromium checks of definition
columns in page and embedded settings panes, plus stacked definition, term, and
history rows at phone widths.

UI Kit is a locked build input, materialized from `kickside/ui-kit` into
`ui/.wippy`; it is not a consumer repository source replacement. `build` emits
only `admin.js`, `settings.js`, their shared chunks and metadata. `pack` checks the reusable embedded artifact. `make release-check VERSION=<version>` verifies the module and runs a private publication dry run. Build inputs,
test entries, UI dependencies and source maps are excluded from the artifact.

Release Please owns versions and changelogs. The repository CI has SQLite and
PostgreSQL lanes and checks legal notices, SPDX headers and secrets. This module
is registered in `.github/modules.json` for independent private publication.

Catalog policy groups Retention and Proposals before a collapsed Advanced section
for processing limits. Deployment-wide controls remain read-only in Advanced.
Audit retention always expires: zero selects the 365-day default.

License [KickSide Community License 1.0](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md).

[Module documentation](docs/README.md) · [KickSide](https://kickside.ai)
