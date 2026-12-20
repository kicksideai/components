<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# PIM product pages

**Status: beta.** Versions are published as `0.x` prereleases (`0.1.0-beta.N`); pages and inputs can still change between releases.

`kickside/pim-ui` adds **Products** to the KickSide navigation at `/pim`. People
browse the catalogs they can read, filter each catalog's products in a grid and
edit product values in their contexts. Catalog setup, form layout, sharing and
plugins stay in PIM administration (`kickside/pim-admin`, **System → Catalogs**);
the Settings and Form layout actions open it for catalog administrators and
show only when the System page lists its Catalogs tab for the reader.

## Pages

- **Catalogs** lists readable catalogs with their product, field and family
  counts. Search filters the loaded catalogs; **Load more catalogs** follows the
  directory continuation.
- **Product grid** filters by text, family, status and the scopes the catalog
  adopts, pages with the returned cursor and remembers the chosen columns per
  viewer. Catalog writers create products from **New product**.
- **Product editor** edits the values the product's level owns, per dimension
  context, and saves them against the version editing started from. A conflicting
  write keeps the draft. The side column shows recent history and readiness.

The page accepts `route`: empty for the catalogs, `<catalog>` for the grid, or
`<catalog>/p/<product>` for the editor. It emits `navigate` with `{ route }`.
Catalog notifications refresh what is shown without replacing a dirty draft.

## Plugin placements

The pages mount the placements of the catalog's active, admitted PIM plugins as
`get_schema` reports them (PIM placement protocol v1). A placement shows when the
reader's catalog access meets its `access` and, when it names aspects, the
catalog adopts one of them. Placements are ordered by `order`, then tag:

- `panel` with `target: product`: product editor panels.
- `column`: product grid columns, with the visible page's ids and a revision.
- `action` with `target` `catalog`, `product` or `selection`: header and
  selection actions; `done` refreshes the page.
- `editor` with `type_ref`: controls for attribute types.
- `link` with `kind` and `target` `picker` or `detail`: link kind views.

A tag that cannot be loaded leaves the page's own control in place.

## Installation and access

Bind `kickside.pim.ui:ui_server` to the host HTTP service; the bundle is served at
`/kickside-pim`. Install `kickside/pim` 0.2.2 or newer and `kickside/widgets`.
The public `kickside.pim.ui.security:module_access` policy grants discovery of the
page and its navigation item and loading of the bundle through the host's
`kickside.pim.ui.security:user_security_scope` (platform Members by default). It
grants no catalog access: every read and write runs through the PIM catalog
endpoints under the signed-in user, and product people names resolve through
`/api/v1/principals/resolve`.

## Build and test

Use Wippy v0.3.66a or newer.

```sh
make setup build typecheck test-ui
make lint check test pack
make postgres-up
make test-pg
make postgres-down
```

The harness replaces `kickside/pim-ui` with this source and selects the local PIM
profile when the sibling `pim` module is present. `make check` runs the module
checks. UI tests cover placement selection, the three pages, value editing,
scope filters and the shared form loading states.

License: [KickSide Community License 1.0](LICENSE).
