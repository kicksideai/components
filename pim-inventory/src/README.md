<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# PIM inventory

Know how many units of a product you have and where. This add-on for KickSide PIM adds stock, locations and reservations to your catalogs.

- An **Available** column in the product list.
- A **Stock** section on each product, with the units at every location. Receive new units or enter a count.
- **Locations** such as a warehouse or a store.
- **Reservations** hold units for an order until it is completed, released or runs out of time.
- Agents can look up stock and, if you allow it, receive and reserve units.

## Install

1. Open **System → Modules** in KickSide and install the modules you need:

   - `kickside/pim`: the catalogs themselves, the tools for agents and the API
   - `kickside/pim-admin`: **System → Catalogs**, where an administrator sets up a catalog
   - `kickside/pim-ui`: **Products** in the menu, where people browse and edit products
   - `kickside/pim-inventory`: optional, for locations, stock and reservations

2. In **System → Catalogs**, open a catalog, turn on **Inventory** under its plugins, and add the inventory fields to the product family. Review and apply.

## First steps

1. Open **Products**, pick the catalog and choose **Locations**. Add your first location.
2. Open a product. In **Stock**, enter the units you received and choose **Receive stock**.
3. Go back to the list. The **Available** column shows the units.

## More

[KickSide PIM](https://github.com/kicksideai/components/tree/main/pim) · [Developing this module](https://github.com/kicksideai/components/blob/main/pim-inventory/README.md)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/pim-inventory/LICENSE) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
