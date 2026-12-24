<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# PIM product pages

Browse product catalogs and edit products. This module adds **Products** to the KickSide menu.

- See the catalogs shared with you, and search and filter their products.
- Choose the columns you want to see. KickSide remembers them for you.
- Open a product to read and edit its values, see its latest changes and what is still missing.
- If two people edit the same product, the second one is told and keeps their text.

People who may only read see the values without any edit controls.

## Install

1. Open **System → Modules** in KickSide and install the modules you need:

   - `kickside/pim`: the catalogs themselves, the tools for agents and the API
   - `kickside/pim-admin`: **System → Catalogs**, where an administrator sets up a catalog
   - `kickside/pim-ui`: **Products** in the menu, where people browse and edit products
   - `kickside/pim-inventory`: optional, for locations, stock and reservations

2. Create a catalog in **System → Catalogs**, or ask an administrator to do it and share it with you.

## First steps

1. Open **Products** and pick a catalog.
2. Choose **New product**, enter its SKU (your own product number) and create it.
3. Fill in the values and choose **Save**.

## More

[KickSide PIM](https://github.com/kicksideai/components/tree/main/pim) · [Developing this module](https://github.com/kicksideai/components/blob/main/pim-ui/README.md)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/pim-ui/LICENSE) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
