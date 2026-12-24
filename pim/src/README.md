<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# KickSide PIM

Keep product information in one place: names, prices, descriptions, sizes and whatever else your products need. People edit it, agents read and update it, and other systems get a clean copy of what is ready to sell.

- **Catalogs** hold products and the fields you decide on, such as text, prices with a currency, dates, choices from a list and links to other products.
- **Values can differ** by language or sales channel, and a variant can take values from its main product.
- **Readiness** tells you which products miss something a channel needs.
- **Every change is recorded**, with who made it and what it was before.
- **Changes can wait for approval**: someone proposes, someone else accepts.

## Install

1. Open **System → Modules** in KickSide and install the modules you need:

   - `kickside/pim`: the catalogs themselves, the tools for agents and the API
   - `kickside/pim-admin`: **System → Catalogs**, where an administrator sets up a catalog
   - `kickside/pim-ui`: **Products** in the menu, where people browse and edit products
   - `kickside/pim-inventory`: optional, for locations, stock and reservations

2. In **System → Security**, give **KickSide PIM** to the people who work with products and **PIM catalog administration** to those who set catalogs up.

## First steps

1. Open **System → Catalogs** and choose **Create catalog**.
2. Add the fields your products need, and a family such as *Shoe* that uses them. Review and apply.
3. Share the catalog with the people who should see it.
4. Open **Products**, pick the catalog and choose **New product**.

To let an agent work with products, give it the **PIM** capability. The read-only variant lets it look things up without changing anything.

## More

[Full behavior](https://github.com/kicksideai/components/blob/main/pim/docs/SPEC.md) · [Building a PIM plugin](https://github.com/kicksideai/components/blob/main/pim/docs/PLUGINS.md) · [Developing this module](https://github.com/kicksideai/components/tree/main/pim)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/pim/LICENSE) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
