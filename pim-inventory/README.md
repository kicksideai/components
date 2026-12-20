<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# PIM inventory

**Status: beta.** Versions are published as `0.x` prereleases (`0.1.0-beta.N`); the contract, events and views can still change between releases.

`kickside/pim-inventory` is a PIM plugin for stock, locations and checkout
reservations. Each catalog that activates it keeps its locations, stock rows,
reservations and movement ledger in the plugin's own tables, under one
attachment the catalog owns and removes with it.

Every write runs in one transaction over the stock row. Receive and adjust change
on-hand stock; reserve holds units until commit, release or expiry. Idempotency
keys preserve command results across retries. The catalog grant decides reads
(READ), stock commands (WRITE) and location management (ADMIN).

## Activation and configuration

The plugin binding is `kickside.pim.inventory.binding:plugin`. A catalog
administrator activates it with a schema change, for example from PIM
administration or `apply_schema`:

```json
{ "declaration": { "plugins": [{ "use": "kickside.pim.inventory.binding:plugin" }],
    "scopes": ["kickside.pim.inventory.binding:stock"] },
  "plugin_configs": { "kickside.pim.inventory.binding:plugin": { "hold_seconds": 900 } } }
```

`hold_seconds` ranges from 60 to 2592000; the `kickside.pim.inventory` settings
namespace supplies the deployment default. Installation binds `target_db` (PIM's
database), `api_router` and `ui_server`.

The description contributes:

- the `inventory` aspect template with `ships_from` (an `inventory.location`
  link) and `reorder_point`;
- the `inventory.location` link kind, resolved and labelled by
  `kickside.pim.inventory.binding:location_target`;
- the `kickside.pim.inventory.binding:stock` scope, which filters the product
  grid by `location`, `available`, `on_hand` and `reserved`;
- a state projection that releases the holds of deleted products;
- the agent tools below and the product page placements.

## Contract and routes

`kickside.pim.inventory:inventory` exposes location upsert and listing, stock
reads, receive, adjust, reserve, commit, release, reservation reads and sweep.
The authenticated router mounts them under `/pim-inventory/catalogs/{id}`:

- `GET` and `POST /locations`
- `GET /stock`, `/reservations` and `/reservations/{reservation_id}`
- `POST /receive`, `/adjust`, `/reserve`, `/commit`, `/release` and `/sweep`

## Events and automation

After its ledger commits, the plugin publishes `stock.changed`, `stock.low`,
`reservation.held`, `reservation.committed`, `reservation.released` and
`reservation.expired` (namespace `kickside.pim.inventory.events`) on the
inventory attachment's thread. One automation port per event picks the
catalog's inventory attachment. A failed append leaves the movement unstamped;
the next command or the retention owner publishes it without a duplicate.

## Agent tools

PIM contributes these tools through its readonly and working traits on catalogs
where the plugin is active. Each calls the inventory contract as the caller.
Assign the public `kickside.pim.inventory.security:tool_access` policy to the
groups whose agents use them.

- `PIMInventoryLocations` → `list_locations` (`state.read`)
- `PIMInventoryStock` → `get_stock` (`state.read`)
- `PIMInventoryReservation` → `get_reservation` (`state.read`)
- `PIMInventoryReservations` → `list_reservations` (`state.read`)
- `PIMInventoryReceive` → `receive` (`state.write`)
- `PIMInventoryAdjust` → `adjust` (`state.write`)
- `PIMInventoryReserve` → `reserve` (`state.write`)
- `PIMInventoryCommit` → `commit` (`state.write`)
- `PIMInventoryRelease` → `release` (`state.write`)

`upsert_location` is administration and `sweep` is maintenance; neither is a tool.

## Placements

The plugin describes these placements; the PIM product pages
(`kickside/pim-ui`) mount them:

- `panel` on products: stock per location, receive and count for writers, holds
  in flight;
- `column` for catalogs adopting the `inventory` aspect: available units, one
  shared stock read per visible page;
- `action` on the catalog for administrators: the Locations dialog;
- `link` picker and detail views for `inventory.location`.

## Build and test

```sh
make setup build typecheck test-ui
make lint strict check test pack
make postgres-up
make test-pg
make postgres-down
```

The harness replaces `kickside/pim-inventory` with this source and selects the
local PIM profile when the sibling `pim` module is present.

License: [KickSide Community License 1.0](LICENSE).
